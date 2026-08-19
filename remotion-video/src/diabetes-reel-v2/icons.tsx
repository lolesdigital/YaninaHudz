import React from "react";

type IconProps = {
  size?: number;
  color?: string;
};

export const PersonIcon: React.FC<IconProps> = ({ size = 48, color = "#2F9C8F" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="7.5" r="3.5" stroke={color} strokeWidth="1.8" />
    <path
      d="M5 20c0-3.6 3.1-6.5 7-6.5s7 2.9 7 6.5"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

export const ImageIcon: React.FC<IconProps> = ({ size = 40, color = "#2F9C8F" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="3" y="4" width="18" height="16" rx="3" stroke={color} strokeWidth="1.6" />
    <circle cx="9" cy="10" r="1.6" stroke={color} strokeWidth="1.4" />
    <path
      d="M4.5 17.5 9 13l3 3 3.5-3.5 4 4"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const BreakfastIcon: React.FC<IconProps> = ({ size = 40, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="13" r="7.5" stroke={color} strokeWidth="1.7" />
    <path d="M12 9.2v3.8l2.6 1.6" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 2.5 7 5M15 2.5l2 2.5" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

export const LunchIcon: React.FC<IconProps> = ({ size = 40, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <ellipse cx="12" cy="13" rx="8" ry="6.4" stroke={color} strokeWidth="1.7" />
    <path d="M4.4 13h15.2" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
    <path d="M8 3.4v3M12 2.6v3.8M16 3.4v3" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

export const SnackIcon: React.FC<IconProps> = ({ size = 40, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 4c3 0 5.5 2.7 5.5 6.2 0 4-2.7 9.3-5.5 9.3S6.5 14.2 6.5 10.2C6.5 6.7 9 4 12 4Z"
      stroke={color}
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path d="M12 4c-.2-1.1.4-2 1.4-2.6" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

export const DinnerIcon: React.FC<IconProps> = ({ size = 40, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="13.5" r="7.6" stroke={color} strokeWidth="1.7" />
    <path d="M9 3v6M7 3v3.4c0 1 .5 1.8 2 1.8s2-.8 2-1.8V3" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 3c-1.2.6-1.8 1.8-1.8 3.4S15 8.6 16.6 8.6" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const LeafIcon: React.FC<IconProps> = ({ size = 48, color = "#2F9C8F" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M5 19c-1-6 2-13 14-14 1 8-3 13-9 14-1.7.2-3.4.2-5 0Z"
      stroke={color}
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path d="M6.5 17.5 15 9" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const DropIcon: React.FC<IconProps> = ({ size = 48, color = "#2F9C8F" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 3s6 6.6 6 10.5a6 6 0 1 1-12 0C6 9.6 12 3 12 3Z"
      stroke={color}
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
  </svg>
);

export const AppleIcon: React.FC<IconProps> = ({ size = 48, color = "#2F9C8F" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12.5 8.2c1.4-1.6 3.6-1.7 4.9-.4 1.6 1.6 1.6 5-1 8-1.4 1.6-2.6 2.4-3.9 2.4s-2.4-.8-3.9-2.4c-2.6-3-2.6-6.4-1-8 1.3-1.3 3.4-1.2 4.9.4Z"
      stroke={color}
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path d="M12.5 8.2c-.2-1.4.4-2.6 1.6-3.4" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

export const HeartCheckIcon: React.FC<IconProps> = ({ size = 48, color = "#2F9C8F" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 20s-7-4.4-9.3-8.8C1.3 8 3 5 6.2 5c1.9 0 3.3 1 4.2 2.4C11.3 6 12.7 5 14.6 5 17.8 5 19.5 8 18.1 11.2 16 15.6 12 20 12 20Z"
      stroke={color}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M8.5 12.5l2 2 4.5-4.5"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
