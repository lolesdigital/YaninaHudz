import React from "react";

type IconProps = {
  size?: number;
  color?: string;
};

export const CalmIcon: React.FC<IconProps> = ({ size = 48, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8" />
    <path
      d="M8 13c1 1.3 2.3 2 4 2s3-.7 4-2"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <circle cx="9" cy="10" r="1" fill={color} />
    <circle cx="15" cy="10" r="1" fill={color} />
  </svg>
);

export const ClockMealIcon: React.FC<IconProps> = ({ size = 48, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="13" r="8" stroke={color} strokeWidth="1.8" />
    <path d="M12 9v4l3 2" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 2h6" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    <path d="M12 2v2" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const AppleIcon: React.FC<IconProps> = ({ size = 48, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12.5 8.2c1.4-1.6 3.6-1.7 4.9-.4 1.6 1.6 1.6 5-1 8-1.4 1.6-2.6 2.4-3.9 2.4s-2.4-.8-3.9-2.4c-2.6-3-2.6-6.4-1-8 1.3-1.3 3.4-1.2 4.9.4Z"
      stroke={color}
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M12.5 8.2c-.2-1.4.4-2.6 1.6-3.4" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const DropIcon: React.FC<IconProps> = ({ size = 48, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 3s6 6.6 6 10.5a6 6 0 1 1-12 0C6 9.6 12 3 12 3Z"
      stroke={color}
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

export const HeartPulseIcon: React.FC<IconProps> = ({ size = 48, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 20s-7-4.4-9.3-8.8C1.3 8 3 5 6.2 5c1.9 0 3.3 1 4.2 2.4C11.3 6 12.7 5 14.6 5 17.8 5 19.5 8 18.1 11.2 16 15.6 12 20 12 20Z"
      stroke={color}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M4 12h3l1.5-2.5L10 15l1.5-4 1.2 1.5H20"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const AlertIcon: React.FC<IconProps> = ({ size = 48, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 3.5 21.5 20h-19L12 3.5Z"
      stroke={color}
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M12 10v4.2" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="12" cy="17" r="1" fill={color} />
  </svg>
);

export const StethoscopeIcon: React.FC<IconProps> = ({ size = 48, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M6 3v6a4 4 0 0 0 8 0V3"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path d="M10 13v2a5 5 0 0 0 10 0v-1.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="20" cy="12" r="1.6" stroke={color} strokeWidth="1.6" />
    <circle cx="6" cy="3" r="1.3" stroke={color} strokeWidth="1.6" />
    <circle cx="14" cy="3" r="1.3" stroke={color} strokeWidth="1.6" />
  </svg>
);
