interface SethOSLogoProps {
  className?: string;
}

export function SethOSLogo({ className = 'w-8 h-8 shrink-0' }: SethOSLogoProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <polygon
        points="20,2 36,11 36,29 20,38 4,29 4,11"
        fill="#0F1623"
        stroke="#F8FAFC"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <polygon
        points="20,5.5 32.5,12.5 32.5,27.5 20,34.5 7.5,27.5 7.5,12.5"
        stroke="#2563EB"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M20 9L26 13L29 19L25.5 26L20 30L14.5 26L11 19L14 13L20 9Z"
        fill="#F8FAFC"
      />
      <path
        d="M15.5 16.5L18 18L16.5 19.5L15.5 16.5ZM24.5 16.5L22 18L23.5 19.5L24.5 16.5Z"
        fill="#080C14"
      />
      <path d="M18 22H22L20 24.5L18 22Z" fill="#2563EB" />
      <path
        d="M17.5 26L20 27.5L22.5 26"
        stroke="#080C14"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
