import Link from "next/link";
import { IoIosArrowDropright } from "react-icons/io";
import { FaArrowRight } from "react-icons/fa";
import KineticTextReveal from "./KineticTextReveal";
type ProjectProps = {
  title: string;
  demo?: string;
  slogan: string;
  description: string;
  techs: string[];
  repository: string;
};
export default function Project({
  title,
  demo,
  slogan,
  description,
  techs,
  repository,
}: ProjectProps) {
  return (
    <div className="font-manrope lg:w-3xl lg:flex lg:flex-col">
      {demo ? (
        <Link href={demo} aria-label={`Visit ${title} demo`}>
          <h3 className="font-barlowcondensed font-bold text-brown text-3xl md:text-4xl lg:text-5xl pt-4 lg:pt-0 flex items-center">
            <KineticTextReveal text={title} />{" "}
            <IoIosArrowDropright
              size={20}
              className="ml-2 lg:size-8 md:size-7 hover:text-tan"
            />
          </h3>
        </Link>
      ) : (
        <h3 className="font-barlowcondensed font-bold text-brown text-3xl md:text-4xl lg:text-5xl pt-4 lg:pt-0 flex items-center">
          <KineticTextReveal text={title} />
        </h3>
      )}

      <p className="font-bold text-tan lg:text-2xl lg:mt-1 md:text-lg">
        {slogan}
      </p>
      <p className="font-semibold text-sm py-2 md:text-[1rem] lg:text-lg leading-relaxed text-brown">
        {description}
      </p>
      <div className="flex gap-2 text-xs my-1">
        {techs.map((tech) => (
          <p
            key={tech}
            className="bg-dark-sand px-2 py-1 lg:text-lg md:text-[1rem] rounded-md font-bold text-brown"
          >
            {tech}
          </p>
        ))}
      </div>
      <Link
        href={`${repository}`}
        target="_blank"
        aria-label={`View ${title} project repository`}
        className="w-44 flex gap-5 items-center pt-3 pb-4 md:mb-3 md:text-[1rem] font-black text-sm lg:text-lg text-tan hover:scale-101 active:scale-98 hover:text-brown transition-transform"
      >
        <p>VIEW SOURCE</p>
        <FaArrowRight aria-hidden="true" className="cursor-pointer" />
      </Link>
    </div>
  );
}
