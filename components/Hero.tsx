import { FaArrowDown } from "react-icons/fa";
import AvatarReveal from "./AvatarReveal";
import KineticTextReveal from "./KineticTextReveal";
export default function Hero() {
  return (
    <section
      id="home"
      className="anchor-section mt-20 flex-col xl:px-40 xl:py-9 lg:px-30 md:py-5 lg:py-7 md:px-15  overflow-hidden border-b border-border-sand px-8 relative h-163 md:h-175"
    >
      <div className="w-full font-extrabold font-manrope justify-start gap-10  lg:text-xl text-tan flex md:text-lg">
        <span>SOFTWARE DEVELOPER</span>
      </div>
      <div className="translate-y-6 lg:px-6">
        <h1 className="font-barlowcondensed font-bold text-8xl leading-20 tracking-tight  text-brown lg:w-144">
          <KineticTextReveal text="BUILDING WHAT MATTERS" />
        </h1>
        <p className="lg:w-128 md:text-xl w-72 font-manrope text-md font-extrabold mt-10 leading-relaxed">
          Full-stack developer who turns ideas into thoughtful, functional
          digital experiences.
        </p>
        <div className="flex gap-7 items-center font-manrope  font-black text-md text-tan mt-9 lg:text-lg">
          <p>SCROLL TO EXPLORE</p>
          <FaArrowDown className="animate-bounce motion-reduce:animate-none" />
        </div>
      </div>
      <AvatarReveal
        src={"/avatar-cutout.webp"}
        width={500}
        height={500}
        sizes="(min-width: 1024px) 40vw, (min-width: 768px) 70vw, 80vw"
        alt={"aswinsankar-avatar"}
        loading="eager"
        className=" overflow-hidden absolute bottom-0 -right-26 w-[80%] z-10 pointer-events-none md:w-[70%] md:right-4 lg:w-[40%] lg:right-30"
      />
    </section>
  );
}
