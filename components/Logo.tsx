import Image from "next/image";
export function Logo({ tone = "dark" }: { tone?: "light" | "dark" }) {
  return <span className={`brand-logo brand-logo-christmas ${tone === "light" ? "brand-logo-light" : ""}`}>
    <Image src="/wp-content/uploads/2026/12/retail-logo.png"
      alt="Micro Depth Technologies" width={640} height={262} sizes="160px" className="h-auto w-full" />
    <svg className="brand-logo-hat" viewBox="0 0 44 38" aria-hidden="true" focusable="false">
      <path d="M5 27C10 15 18 7 31 2c-3 9 0 15 8 19-9 4-21 6-34 6Z" fill="#c41e3a" />
      <path d="M4 26c11 0 24-3 34-7 3 2 4 4 4 7-11 6-25 8-38 5-2-1-2-3 0-5Z" fill="#fff" />
      <circle cx="32" cy="4" r="4" fill="#fff" />
    </svg>
  </span>;
}
