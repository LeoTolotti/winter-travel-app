import { Image } from 'expo-image';
import type { ImageStyle, StyleProp } from 'react-native';

interface Props {
  uri: string;
  /** Shown blurred while the photo loads, instead of a blank box */
  blurhash?: string;
  style?: StyleProp<ImageStyle>;
}

/** Remote image cached on disk after the first load. */
export default function CachedImage({ uri, blurhash, style }: Props) {
  return (
    <Image
      source={{ uri }}
      placeholder={blurhash ? { blurhash } : undefined}
      placeholderContentFit="cover"
      style={style}
      cachePolicy="disk"
      contentFit="cover"
      transition={200}
      recyclingKey={uri}
    />
  );
}
