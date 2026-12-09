import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react";

export default function EnquiryArrow({
  className = "",
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md";
}) {
  const dim = size === "sm" ? "h-10 w-10" : "h-12 w-12";

  return (
    <span
      className={`relative inline-flex ${dim} shrink-0 items-center justify-center overflow-hidden rounded-full ${className}`}
    >
      <Image
        src="/media/downtown.jpg"
        alt=""
        fill
        className="object-cover"
        sizes="48px"
        aria-hidden
      />
      <span className="absolute inset-0 bg-black/35" aria-hidden />
      <ArrowUpRight
        className="relative z-10 h-5 w-5 text-white"
        weight="bold"
      />
    </span>
  );
}
