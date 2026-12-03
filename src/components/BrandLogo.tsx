import Image from "next/image";
import Link from "next/link";
import { BRAND_MARK } from "@/lib/site";

export function BrandMark({ size = 36 }: { size?: number }) {
  return <Image src={BRAND_MARK} width={size} height={size} alt="" loading="eager" unoptimized className="shrink-0" />;
}

export function BrandLogo() {
  return (
    <Link href="/" className="brand-logo-cp">
      <BrandMark />
      <span className="brand-title-text">Top Five <span className="brand-title-highlight">Pick</span></span>
    </Link>
  );
}
