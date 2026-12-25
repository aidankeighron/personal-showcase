// The version lives in package.json; the Build APK workflow bumps its patch.
const { version } = require('./package.json');
const [major, minor, patch] = version.split('.').map(Number);
const BG = '#1A1A1A';

module.exports = {
  expo: {
    name: 'Personal Showcase',
    slug: 'personal-showcase',
    version,
    orientation: 'default',
    icon: './assets/images/icon.png',
    scheme: 'personalshowcase',
    userInterfaceStyle: 'automatic',
    newArchEnabled: true,
    ios: { supportsTablet: true },
    android: {
      edgeToEdgeEnabled: true,
      package: 'com.aidankeighron.personalshowcase',
      versionCode: major * 10000 + minor * 100 + patch,
      adaptiveIcon: { foregroundImage: './assets/images/adaptive-icon.png', backgroundColor: BG },
    },
    web: { favicon: './assets/images/favicon.png' },
    plugins: [
      'expo-router',
      ['expo-splash-screen', { image: './assets/images/splash-icon.png', imageWidth: 288, resizeMode: 'contain', backgroundColor: BG }],
      'expo-video',
    ],
    experiments: { typedRoutes: true },
    extra: { eas: { projectId: '411d2cce-750a-4d4d-975c-a8819bea7720' } },
  },
};
