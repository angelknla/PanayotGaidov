import BrandMark, { brandBackground } from '@components/BrandMark/BrandMark';

export const AppIcon = ({ size }: { size: number }) => (
  <div
    style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: brandBackground,
    }}
  >
    <BrandMark size={size * 0.78} />
  </div>
);
