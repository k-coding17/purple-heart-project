import Image from "next/image";
import Link from "next/link";

const LOGO = {
  src: "/php-logo.png",
  width: 635,
  height: 722,
  alt: "Purple Heart Project",
} as const;

type LogoProps = {
  imageClassName?: string;
  showText?: boolean;
  /** When false, org name hides on small screens (navbar). Footer should pass true. */
  alwaysShowText?: boolean;
  priority?: boolean;
  /** Size of the org name; the footer uses a larger size than the navbar. */
  textClassName?: string;
};

export default function Logo({
  imageClassName = "h-10 w-auto",
  showText = true,
  alwaysShowText = false,
  priority = false,
  textClassName = "text-lg",
}: LogoProps) {
  return (
    <Link href="/" className="flex items-center gap-3 group shrink-0">
      <Image
        src={LOGO.src}
        alt={LOGO.alt}
        width={LOGO.width}
        height={LOGO.height}
        className={`object-contain group-hover:opacity-90 transition-opacity ${imageClassName}`}
        priority={priority}
      />
      {showText && (
        <span
          className={`text-brand font-bold ${textClassName} tracking-tight leading-tight${alwaysShowText ? "" : " hidden sm:block"}`}
        >
          <span className="block">Purple</span>
          <span className="block">Heart</span>
          <span className="block">Project</span>
        </span>
      )}
    </Link>
  );
}
