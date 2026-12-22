export default function LotusMark({ size = 36, className = '', decorative = false }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden={decorative ? 'true' : undefined}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : 'Lotus flower'}
    >
      <path d="M32 9c-7 9-9.5 17.6 0 28 9.5-10.4 7-19 0-28Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
      <path d="M14 22c-.7 11.8 6 20.1 18 23 12-2.9 18.7-11.2 18-23-9.8 2.9-15.7 9-18 17-2.3-8-8.2-14.1-18-17Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
      <path d="M5 36c4.7 11.8 14.4 18 27 18s22.3-6.2 27-18c-11.7.2-20.7 4.7-27 13-6.3-8.3-15.3-12.8-27-13Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
      <path d="M32 53v5M18 58h28" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  );
}
