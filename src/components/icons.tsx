// Iconos lineales propios: trazo principal en currentColor y un detalle en cobre (.c).
import type { ReactNode } from "react";

const Icon = ({ size = 40, children }: { size?: number; children: ReactNode }) => (
  <svg className="ico" viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
    {children}
  </svg>
);

export const ComputerIcon = () => (
  <Icon>
    <rect x="3" y="7" width="24" height="18" rx="1" />
    <path d="M15 25v6M9 31h12" />
    <rect x="30" y="7" width="7" height="24" rx="1" />
    <path className="c" d="M32 12h3M32 15.500h3M33.5 26v.1" />
  </Icon>
);

export const SystemIcon = () => (
  <Icon>
    <rect x="4" y="6" width="32" height="28" rx="1" />
    <path d="M4 13h32M8 9.500h.1M11.5 9.500h.1" />
    <path className="c" d="M25.2 21.200a5.6 5.6 0 1 0 .3 4.300M25.6 17.600v3.900h-3.9" />
  </Icon>
);

export const AppsIcon = () => (
  <Icon>
    <path d="M20 5 35 13 20 21 5 13z" />
    <path d="M5 20l15 8 15-8" />
    <path className="c" d="M5 27l15 8 15-8" />
  </Icon>
);

export const WindowsIcon = () => (
  <Icon>
    <rect x="5" y="5" width="13.5" height="13.5" />
    <rect x="21.5" y="5" width="13.5" height="13.5" />
    <rect x="5" y="21.5" width="13.5" height="13.5" />
    <rect className="c" x="21.5" y="21.5" width="13.5" height="13.5" />
  </Icon>
);

export const CloudIcon = () => (
  <Icon>
    <path d="M12 30h16.500a7.5 7.5 0 0 0 1-14.900A10.5 10.5 0 0 0 9.6 14.3 8 8 0 0 0 12 30z" />
    <path className="c" d="M20 25.500v-8.500M16.2 20.5 20 16.700l3.8 3.8" />
  </Icon>
);

export const CartIcon = () => (
  <Icon>
    <path d="M3 7h5l4.5 18h17.500L35 12H9.3" />
    <circle className="c" cx="15" cy="31" r="2.2" />
    <circle className="c" cx="28" cy="31" r="2.2" />
  </Icon>
);

export const ChipIcon = () => (
  <Icon>
    <rect x="10" y="10" width="20" height="20" rx="1" />
    <path d="M15 10V5M20 10V5M25 10V5M15 35v-5M20 35v-5M25 35v-5M10 15H5M10 20H5M10 25H5M35 15h-5M35 20h-5M35 25h-5" />
    <rect className="c" x="16" y="16" width="8" height="8" />
  </Icon>
);

export const ShieldIcon = () => (
  <Icon>
    <path d="M20 4 34 9v10c0 8.5-6 14.3-14 17-8-2.7-14-8.5-14-17V9z" />
    <path className="c" d="m20 13 2.1 4.3 4.7.7-3.4 3.3.8 4.7-4.2-2.2-4.2 2.2.8-4.7-3.4-3.3 4.7-.7z" />
  </Icon>
);

export const HeadsetIcon = () => (
  <Icon>
    <path d="M7 24v-4a13 13 0 0 1 26 0v4" />
    <rect x="5" y="22" width="6" height="10" rx="2" />
    <rect x="29" y="22" width="6" height="10" rx="2" />
    <path className="c" d="M32 32v1.500a3 3 0 0 1-3 3h-6" />
  </Icon>
);

export const PhoneIcon = () => (
  <Icon size={24}>
    <path d="M21 16.6v3a1.8 1.8 0 0 1-2 1.800A18 18 0 0 1 2.6 5 1.8 1.8 0 0 1 4.4 3h3a1.8 1.8 0 0 1 1.8 1.500l.7 2.800-2 2.2a14.5 14.5 0 0 0 6.6 6.600l2.200-2 2.800.7A1.8 1.8 0 0 1 21 16.6z" />
  </Icon>
);

export const MailIcon = () => (
  <Icon size={24}>
    <rect x="2.5" y="5" width="19" height="14" />
    <path d="m3 6 9 7 9-7" />
  </Icon>
);

export const PinIcon = () => (
  <Icon size={24}>
    <path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" />
    <circle cx="12" cy="10" r="2.5" />
  </Icon>
);

export const DownloadIcon = () => (
  <Icon size={24}>
    <path d="M12 3v12M7.5 11l4.5 4.5 4.5-4.5M4 20.5h16" />
  </Icon>
);

export const SendIcon = () => (
  <Icon size={24}>
    <path d="M21.5 2.5 14 21.5l-3.5-8-8-3.5zM21.5 2.5l-11 11" />
  </Icon>
);
