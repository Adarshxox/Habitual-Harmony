import type { SVGProps } from 'react';

export function LeafIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11 20A7 7 0 0 1 4 13q0-4.5 4.5-5A7 7 0 0 1 18 8a7 7 0 0 1-7 12z" />
      <path d="M12 18a7 7 0 0 0 7-7c0-4.5-4.5-5-4.5-5S11 6.5 11 11a7 7 0 0 0 1 4z" />
    </svg>
  );
}
