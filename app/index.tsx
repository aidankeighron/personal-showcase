import AsyncStorage from '@react-native-async-storage/async-storage';
import MasonryList from '@react-native-seoul/masonry-list';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import * as ImagePicker from 'expo-image-picker';
import * as ScreenOrientation from 'expo-screen-orientation';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect, useState } from 'react';
import {
  BackHandler, Image, Platform,
  Pressable,
  SafeAreaView, StatusBar, StyleSheet,
  Text,
  useWindowDimensions, View
} from 'react-native';
import AppButton from '../components/AppButton';
import AppDialog from '../components/AppDialog';
import MediaElement from '../components/element';
import { displaySize, Media } from '../util/constants';
import { fonts, radius, space, useColors } from '../util/theme';

const MEDIA_KEY = '@MyPhotoGallery:mediaItems';

async function saveMediaItems(items: Media[]) {
  try {
    const jsonValue = JSON.stringify(items);
    await AsyncStorage.setItem(MEDIA_KEY, jsonValue);
    console.log('media saved');
  }
  catch (e) {
    console.error('Error saving media:', e);
  }
}

async function loadMediaItems(): Promise<Media[]> {
  try {
    const jsonValue = await AsyncStorage.getItem(MEDIA_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  }
  catch (e) {
    console.error('Error loading media references:', e);
    return [];
  }
}

async function requestPermissions() {
  const {status: mediaLibraryStatus} = await ImagePicker.requestMediaLibraryPermissionsAsync();
  const {status: cameraStatus} = await ImagePicker.requestCameraPermissionsAsync();

  if (mediaLibraryStatus !== 'granted') {
    alert('Permission to access media library is required!');
    return false;
  }
  if (cameraStatus !== 'granted') {
    alert('Permission to access camera is required!');
    return false;
  }
  return true;
}

type FullscreenElementProps = {
  item: Media,
}
function FullscreenElement({item}: FullscreenElementProps) {
  const {width, height} = useWindowDimensions();
  const c = useColors();
  const [rotate, setRotate] = useState<boolean>(() => {
    const size = displaySize(item);
    return size.width > size.height;
  });

  useEffect(() => {
    if (rotate) {
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
    }
    else {
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT);
    }
  }, [rotate])

  useEffect(() => {
    return () => {
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT);
    }
  }, [])

  const player = useVideoPlayer(item.uri, player => {
    player.loop = true;
    player.play();
  });

  const rotateButton = (
    <Pressable style={[styles.fullscreenRotate, {backgroundColor: c.surfaceRaised}]} onPress={() => {setRotate(!rotate)}}>
      <MaterialIcons name="refresh" size={24} color={c.ink} />
    </Pressable>
  );

  switch (item.type) {
    case 'image':
      return <>
        <Image source={{uri: item.uri}} style={styles.media} resizeMode="contain" />
        {rotateButton}
      </>
    default:
      return <>
        <View style={styles.media}>
          <VideoView style={[styles.media, {zIndex: 50}]} player={player} contentFit='contain' nativeControls={false} />
        </View>
        {rotateButton}
        <View style={{zIndex: 100, width, height, position: 'absolute'}}></View>
      </>
  }
};

export default function HomeScreen() {
  const [mediaItems, setMediaItems] = useState<Media[]>([]);
  const [showWebsite, setShowWebsite] = useState<boolean>(false);
  const [website, setWebsite] = useState<string>("");
  const [fullscreenItem, setFullscreenItem] = useState<Media | null>(null);
  const c = useColors();

  useEffect(() => {
    const fetchStoredMedia = async () => {
      const stored = await loadMediaItems();
      setMediaItems(stored);
    };
    fetchStoredMedia();
  }, []);

  // Android back closes the open photo/video instead of leaving the app.
  useEffect(() => {
    if (!fullscreenItem) return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      setFullscreenItem(null);
      return true;
    });
    return () => subscription.remove();
  }, [fullscreenItem]);

  const pickMedia = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsMultipleSelection: true, quality: 1,
    });

    if (!result.canceled) {
      const selectedAssets: Media[] = result.assets.map(asset => ({
        uri: asset.uri, type: asset.type,
        width: asset.width, height: asset.height,
        rotation: (asset as any).rotation ?? 0,
        id: asset.assetId || Date.now().toString() + Math.random().toString(),
      }));
      console.log('Selected media assets:', selectedAssets);
      const updatedMediaItems = [...mediaItems, ...selectedAssets];
      setMediaItems(updatedMediaItems);
      saveMediaItems(updatedMediaItems);
    }
  };

  return (
    <SafeAreaView style={[styles.AndroidSafeArea, {backgroundColor: c.bg}]}>
      <View style={styles.topBar}>
        <Image source={require('../assets/images/icon.png')} style={styles.appMark} />
        <Text style={[styles.title, {color: c.ink}]}>Personal Showcase</Text>
      </View>
      <View style={styles.actions}>
        <AppButton onPress={() => setShowWebsite(true)} title='Website' variant='tonal' />
        <AppButton onPress={pickMedia} title='Image/Video' />
      </View>
      <MasonryList data={mediaItems} numColumns={2} keyExtractor={(item) => item.uri}
        contentContainerStyle={styles.gridContainer} ListFooterComponent={<View style={{height: 40}}></View>}
        renderItem={({item, i}) => <MediaElement index={i} item={item as Media} mediaItems={mediaItems}
          setMediaItems={setMediaItems} setFullscreenItem={setFullscreenItem} saveMediaItems={saveMediaItems} />}
      />
      {fullscreenItem && (
        <Pressable onPress={() => setFullscreenItem(null)} style={[styles.fullScreenContainer, {backgroundColor: c.bg}]}>
          <FullscreenElement item={fullscreenItem} />
        </Pressable>
      )}
      <AppDialog visible={showWebsite} onClose={() => setShowWebsite(false)}
        input={{value: website, onChangeText: setWebsite, autoCapitalize: 'none', keyboardType: 'url'}}>
        <AppButton onPress={() => setShowWebsite(false)} title='Cancel' variant='text' />
        <AppButton title='Add' onPress={() => {
          let websiteUri = website;
          if (!websiteUri.includes("http")) {
            websiteUri = "https://" + websiteUri;
          }
          const newWebsite: Media = {
            uri: websiteUri, type: 'website',
            width: 100,
            height: 100,
            rotation: 0,
            id: Date.now().toString() + Math.random().toString(),
          };
          console.log('Added website:', newWebsite);
          const updatedMediaItems = [...mediaItems, newWebsite];
          setMediaItems(updatedMediaItems);
          saveMediaItems(updatedMediaItems);
          setShowWebsite(false);
        }} />
      </AppDialog>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  AndroidSafeArea: {
    flex: 1,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  topBar: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    paddingHorizontal: space.lg,
  },
  appMark: {
    width: 32,
    height: 32,
    borderRadius: radius.md,
  },
  title: {
    fontSize: 20,
    fontFamily: fonts.title,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: space.sm,
    paddingHorizontal: space.lg,
    paddingVertical: space.xs,
  },
  gridContainer: {
    width: '100%',
    marginVertical: space.sm,
  },
  media: {
    width: '100%',
    height: '100%',
  },
  fullScreenContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
  },
  fullscreenRotate: {
    position: 'absolute',
    top: (Platform.OS === 'android' ? (StatusBar.currentHeight ?? 0) : 0) + space.lg,
    left: space.md,
    height: 48,
    width: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 200,
  },
});
