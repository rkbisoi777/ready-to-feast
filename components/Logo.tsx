/* eslint-disable @next/next/no-img-element */

/**
 * Brand logo. Both files are cut from the original artwork with its forest-green
 * background, so they sit seamlessly on bg-forest surfaces (header, footer).
 */
export default function Logo({ variant = "mark", className = "" }: { variant?: "mark" | "full"; className?: string }) {
  if (variant === "full") {
    return <img src="/brand/logo-full.webp" alt="Ready to Feast" width={426} height={360} loading="lazy" decoding="async" className={`h-28 w-auto ${className}`} />;
  }
  return <img src="/brand/logo-mark.webp" alt="Ready to Feast" width={252} height={180} fetchPriority="high" decoding="async" className={`h-11 w-auto lg:h-14 ${className}`} />;
}
