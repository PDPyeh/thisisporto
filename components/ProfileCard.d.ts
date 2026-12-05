import { FC } from 'react';

interface ProfileCardProps {
  avatarUrl?: string;
  iconUrl?: string;
  grainUrl?: string;
  innerGradient?: string;
  behindGlowEnabled?: boolean;
  behindGlowColor?: string;
  behindGlowSize?: string;
  className?: string;
  enableTilt?: boolean;
  enableMobileTilt?: boolean;
  mobileTiltSensitivity?: number;
  name?: string;
  title?: string;
  /** Load the avatar eagerly, for a card shown above the fold. */
  priority?: boolean;
}

declare const ProfileCard: FC<ProfileCardProps>;
export default ProfileCard;
