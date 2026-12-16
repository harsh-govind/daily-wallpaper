export type DeviceFrameStyle = {
  maxWidth: string;
  frame: { padding: string; borderRadius: string };
  screen: { aspectRatio: string; borderRadius: string };
};

export type PrimaryCtaProps = {
  href: string;
  className?: string;
  onCopied?: () => void;
};
