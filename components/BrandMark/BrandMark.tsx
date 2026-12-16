export const brandBackground = '#302e2c';

const BrandMark = ({ size = 34 }: { size?: number }) => (
  <span
    aria-hidden="true"
    style={{
      display: 'flex',
      flexShrink: 0,
      alignItems: 'center',
      justifyContent: 'center',
      width: size,
      height: size,
      borderRadius: size * 0.13,
      background: brandBackground,
      color: '#f8f7f5',
      fontFamily: 'serif',
      fontSize: size * 0.53,
      fontWeight: 700,
      letterSpacing: '-0.09em',
    }}
  >
    PG
  </span>
);

export default BrandMark;
