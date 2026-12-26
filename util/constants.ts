export type Media = {
  id: string,
  uri: string,
  type: "image" | "video" | "livePhoto" | "pairedVideo" | "website" | undefined,
  width: number,
  height: number,
  rotation: number,
}

// Size as shown on screen. Videos are stored with their raw frame size plus a
// rotation of 0/90/180/270; the picker already corrects photos (rotation 0).
export function displaySize(item: Media) {
  const sideways = Math.abs(item.rotation ?? 0) % 180 === 90;
  return sideways
    ? { width: item.height, height: item.width }
    : { width: item.width, height: item.height };
}
