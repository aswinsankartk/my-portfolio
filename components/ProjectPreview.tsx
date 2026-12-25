import Image from "next/image";

type ProjectPreviewProps = {
  src: string;
  alt: string;
  address: string;
};

export default function ProjectPreview({ src, alt, address }: ProjectPreviewProps) {
  return (
    <div className="flex h-48 w-full flex-col overflow-hidden rounded-lg border border-tan/50 bg-sand shadow-sm md:h-64 lg:w-[36%] lg:shrink-0">
      <div className="flex h-8 shrink-0 items-center gap-2 border-b border-border-sand bg-dark-sand px-3">
        <span aria-hidden="true" className="size-2 rounded-full bg-tan" />
        <span aria-hidden="true" className="size-2 rounded-full bg-yellow" />
        <span aria-hidden="true" className="size-2 rounded-full bg-brown" />
        <span className="ml-2 flex h-5 min-w-0 flex-1 items-center truncate rounded-full bg-sand px-3 font-manrope text-[10px] font-semibold text-brown md:text-xs">
          {address}
        </span>
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden bg-sand">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}
