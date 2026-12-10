import * as React from "react";

export function DeepDiveRepoIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Diver / Deep exploration radar & code layer motif */}
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3a9 9 0 0 1 9 9" />
      <path d="M7 12a5 5 0 0 1 5-5" />
      <path d="M9.5 9.5l5 5" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </svg>
  );
}

export default DeepDiveRepoIcon;
