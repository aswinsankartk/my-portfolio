import { IoMdMail } from "react-icons/io";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Link from "next/link";
export default function Footer() {
  return (
    <footer className="bg-sand py-3 flex justify-between px-5 md:py-4 md:px-7">
      <div className=" text-brown font-extrabold font-manrope text-sm md:text-lg lg:font-bold">
        <p>{new Date().getFullYear()} &copy; ASWIN SANKAR TK</p>
      </div>
      <div className="flex gap-6 md:gap-7 lg:gap-8 items-center">
        <Link className="social-link" href={"mailto:aswinsankartk@gmail.com"} aria-label="Email Aswin">
          <IoMdMail
            size={19}
            className="text-brown md:size-6 hover:scale-101 active:scale-98 hover:text-tan transition-transform"
          />
        </Link>
        <Link className="social-link" href={"https://linkedin.com/in/aswinsankartk"} aria-label="Aswin on LinkedIn">
          <FaLinkedin
            size={19}
            className="text-brown md:size-6 hover:scale-101 active:scale-98 hover:text-tan transition-transform"
          />
        </Link>
        <Link className="social-link" href={"https://github.com/aswinsankartk"} aria-label="Aswin on GitHub">
          <FaGithub
            size={18}
            className="text-brown md:size-6 hover:scale-101 active:scale-98 hover:text-tan transition-transform"
          />
        </Link>
        <Link className="social-link" href={"https://x.com/aswinsankartk"} aria-label="Aswin on X">
          <FaXTwitter
            size={18}
            className="text-brown md:size-6 hover:scale-101 active:scale-98 hover:text-tan transition-transform"
          />
        </Link>
      </div>
    </footer>
  );
}
