/**
 * Metro resolves image imports to an asset reference at build time. Declaring
 * them here lets components import artwork with a normal ES import and keeps
 * the result typed as an image source.
 */
declare module '*.png' {
  import type { ImageSourcePropType } from 'react-native';

  const source: ImageSourcePropType;
  export default source;
}

declare module '*.webp' {
  import type { ImageSourcePropType } from 'react-native';

  const source: ImageSourcePropType;
  export default source;
}
