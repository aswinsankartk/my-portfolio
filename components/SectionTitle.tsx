import type { IconType } from "react-icons";
import {
  FaBriefcase,
  FaCamera,
  FaHandshake,
  FaLaptopCode,
  FaTools,
  FaUser,
} from "react-icons/fa";

type SectionText = {
  text: string;
};

const sectionIcons: Record<string, IconType> = {
  "ABOUT ME": FaUser,
  "SELECTED WORK": FaLaptopCode,
  "BEYOND THE SCREEN": FaCamera,
  EXPERIENCE: FaBriefcase,
  "THE TOOLBOX": FaTools,
  "LET'S BUILD": FaHandshake,
};

export default function SectionTitle({ text }: SectionText) {
  const Icon = sectionIcons[text];

  return (
    <div className="w-full font-extrabold font-manrope justify-start items-center gap-2 md:text-lg lg:text-xl md:mb-2 lg:mb-3 flex">
      {Icon && <Icon aria-hidden="true" size={18} className="shrink-0 text-tan" />}
      <h2 className="text-brown">
        {text}
      </h2>
    </div>
  );
}
