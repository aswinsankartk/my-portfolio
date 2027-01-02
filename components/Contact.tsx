import Link from "next/link";
import SectionTitle from "./SectionTitle";
import { FaArrowRight } from "react-icons/fa";
import AvatarReveal from "./AvatarReveal";
import KineticTextReveal from "./KineticTextReveal";

export default function Contact() {
  return (
    <section
      id="contact"
      className="anchor-section md:px-15 md:py-8 flex-col xl:px-40 xl:py-9 lg:px-30 lg:py-7  overflow-hidden border-b border-border-sand px-8 py-6 relative h-150 lg:h-144"
    >
      <SectionTitle text={"LET'S BUILD"} />
      <h2 className="lg:text-8xl lg:px-6 font-barlowcondensed font-bold text-7xl leading-16 tracking-tight pt-3 text-brown">
        <KineticTextReveal text="SOMETHING GREAT" />
      </h2>
      <p className="lg:text-xl md:text-xl lg:pl-6 lg:w-130 w-72 font-manrope text-md font-extrabold mt-7 leading-relaxed">
        Have an idea or opportunity? Let&apos;s connect and build something
        impactful.
      </p>
      <Link
        href={"https://calendly.com/aswinsankartk"}
        target="_blank"
        className="lg:pl-6 md:text-lg flex gap-5 items-center font-manrope  font-black text-md text-tan mt-8 w-44 lg:w-72 hover:scale-101 active:scale-98 hover:text-brown transition-transform"
      >
        <p>GET IN TOUCH</p>
        <FaArrowRight aria-hidden="true" className="cursor-pointer" />
      </Link>
      <AvatarReveal
        src={"/avatar-working.webp"}
        width={500}
        height={500}
        sizes="(min-width: 1024px) 40vw, (min-width: 768px) 70vw, 95vw"
        alt="aswinsankar-avatar-working"
        className="overflow-hidden absolute bottom-0 -right-26 w-[95%] z-5 pointer-events-none md:w-[70%] md:right-4 lg:w-[40%] lg:right-30"
      />
    </section>
  );
}
