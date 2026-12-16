import { AppIcon } from '@components/AppIcon/AppIcon';
import { ImageResponse } from 'next/og';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

const Icon = () => new ImageResponse(<AppIcon size={size.width} />, size);

export default Icon;
