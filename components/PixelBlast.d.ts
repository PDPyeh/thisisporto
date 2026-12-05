import { CSSProperties, FC } from 'react';

interface PixelBlastProps {
  variant?: 'square' | 'circle' | 'triangle' | 'diamond';
  pixelSize?: number;
  color?: string;
  className?: string;
  style?: CSSProperties;
  patternScale?: number;
  patternDensity?: number;
  pixelSizeJitter?: number;
  enableRipples?: boolean;
  rippleIntensityScale?: number;
  rippleThickness?: number;
  rippleSpeed?: number;
  /** 0 draws one still frame. */
  speed?: number;
  transparent?: boolean;
  edgeFade?: number;
}

declare const PixelBlast: FC<PixelBlastProps>;
export default PixelBlast;
