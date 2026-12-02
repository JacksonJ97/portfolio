import type { SVGProps } from "react";

function SQL(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      {...props}
      viewBox="0 0 16 16"
      fill="none"
      stroke="#FACC15"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse cx={8} cy={3.5} rx={5.75} ry={2.25} />
      <path d="M2.25 3.5v9c0 1.24 2.57 2.25 5.75 2.25s5.75-1.01 5.75-2.25v-9" />
      <path d="M2.25 8c0 1.24 2.57 2.25 5.75 2.25S13.75 9.24 13.75 8" />
    </svg>
  );
}

export { SQL };
