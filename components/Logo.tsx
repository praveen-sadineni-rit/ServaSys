import Image from "next/image";

/* Serva Systems brand logo. Image files live in /public:
   logo.png / logo-white.png  (full lockup, light and dark backgrounds)
   logo-mark.png / logo-mark-white.png  (S mark only) */

/* Mark only, for light backgrounds. */
export function Logo({ size = 40 }: { size?: number }) {
  return <Image src="/logo-mark.png" alt="" aria-hidden width={Math.round((size * 360) / 316)} height={size} />;
}

/* Mark only, reversed for dark backgrounds. */
export function LogoOnDark({ size = 40 }: { size?: number }) {
  return <Image src="/logo-mark-white.png" alt="" aria-hidden width={Math.round((size * 360) / 316)} height={size} />;
}

/* Full logo lockup. `height` is the rendered height in px. */
export function BrandLockup({ dark = false, height = 44 }: { dark?: boolean; height?: number }) {
  return (
    <Image
      src={dark ? "/logo-white.png" : "/logo.png"}
      alt="Serva Systems"
      width={Math.round((height * 1000) / 230)}
      height={height}
      priority
      className="block"
    />
  );
}
