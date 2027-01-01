interface SethOSLogoProps {
  className?: string;
}

export function SethOSLogo({ className = 'w-8 h-8 shrink-0' }: SethOSLogoProps) {
  return (
    <img
      src="/sethos-logo.svg"
      alt="SETH-OS"
      className={className}
      width={40}
      height={40}
      decoding="async"
    />
  );
}
