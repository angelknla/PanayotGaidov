import { getImageProps, type ImageProps } from 'next/image';
import { preload } from 'react-dom';

const mobileMedia = '(max-width: 767px)';
const desktopMedia = '(min-width: 768px)';

type ProjectImageProps = Pick<
  ImageProps,
  'src' | 'alt' | 'width' | 'height' | 'sizes' | 'className' | 'quality'
> & {
  priority?: boolean;
  mobile?: Pick<ImageProps, 'src' | 'width' | 'height'>;
};

const preloadImage = (
  { src, srcSet, sizes }: ReturnType<typeof getImageProps>['props'],
  media?: string
) =>
  preload(src, {
    as: 'image',
    imageSrcSet: srcSet,
    imageSizes: sizes,
    fetchPriority: 'high',
    media,
  });

const ProjectImage = ({ priority = false, mobile, ...image }: ProjectImageProps) => {
  const options = {
    ...image,
    loading: priority ? 'eager' : 'lazy',
    fetchPriority: priority ? 'high' : undefined,
  } satisfies ImageProps;
  const { props } = getImageProps(options);
  const mobileProps = mobile ? getImageProps({ ...options, ...mobile }).props : undefined;

  if (priority) {
    preloadImage(props, mobileProps ? desktopMedia : undefined);
    if (mobileProps) preloadImage(mobileProps, mobileMedia);
  }

  // biome-ignore lint/performance/noImgElement: Next.js generates the optimized URLs on the server.
  const photo = <img {...props} alt={image.alt} />;

  if (!mobileProps) return photo;

  return (
    <picture>
      <source media={mobileMedia} srcSet={mobileProps.srcSet} sizes={mobileProps.sizes} />
      {photo}
    </picture>
  );
};

export default ProjectImage;
