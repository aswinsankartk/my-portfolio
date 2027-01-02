"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Logo from "./icons/Logo";
import { IoMenu, IoClose } from "react-icons/io5";

const navLinks = [
  {
    href: "#home",
    label: "Home",
  },
  {
    href: "#about",
    label: "About",
  },

  {
    href: "#projects",
    label: "Projects",
  },
  {
    href: "#photography",
    label: "Gallery",
  },
  {
    href: "#experience",
    label: "Experience",
  },
  {
    href: "#skills",
    label: "Skills",
  },
  {
    href: "#contact",
    label: "Contact",
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    if (!open) {
      if (menu.open) menu.close();
      return;
    }

    if (!menu.open) menu.showModal();

    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const desktopBreakpoint = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => {
      if (!desktopBreakpoint.matches) return;
      menu.close();
      setOpen(false);
    };

    desktopBreakpoint.addEventListener("change", closeOnDesktop);
    return () => {
      desktopBreakpoint.removeEventListener("change", closeOnDesktop);
      document.body.style.overflow = previousBodyOverflow;
    };
  }, [open]);

  const closeMenu = (restoreFocus = false) => {
    const menu = menuRef.current;
    if (menu?.open) menu.close();
    setOpen(false);
    if (restoreFocus) buttonRef.current?.focus();
  };

  return (
    <header className="bg-sand fixed top-0 left-0 z-11 w-full py-2 px-3 md:px-4 md:py-3 flex justify-between items-center border-b border-border-sand lg:shadow-2xs">
      <Link
        href="#home"
        aria-label="Aswin Sankar TK Logo"
        className="flex items-center"
      >
        <Logo
          color="currentColor"
          className=" w-9 md:w-10 lg:w-11 text-brown"
        />
        <span className="font-barlowcondensed font-bold text-brown text-2xl mx-1 md:text-3xl">
          ASWIN SANKAR TK
        </span>
      </Link>
      <nav aria-label="Primary">
        <button
          onClick={() => setOpen(true)}
          ref={buttonRef}
          className="absolute z-15 grid size-11 cursor-pointer place-items-center md:hidden right-2 top-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tan"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          <IoMenu size={30} className="text-brown hover:text-tan transition-colors" />
        </button>
        <dialog
          ref={menuRef}
          id="mobile-navigation"
          aria-label="Mobile navigation"
          onCancel={(event) => {
            event.preventDefault();
            closeMenu(true);
          }}
          onClose={() => setOpen(false)}
          className={`md:hidden ${open ? "flex animate-menu-open" : "hidden"} fixed left-0 top-0 z-13 m-0 h-dvh w-dvw max-h-none max-w-none flex-col items-center justify-center gap-5 border-0 bg-sand p-0 font-manrope text-2xl font-bold text-md`}
        >
          <button
            type="button"
            onClick={() => closeMenu(true)}
            aria-label="Close menu"
            className="absolute right-2 top-1 grid size-11 place-items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tan"
          >
            <IoClose size={30} className="text-brown" />
          </button>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => closeMenu()}
              className="hover:text-tan hover:scale-102 active:scale-98 transition-transform"
              aria-label={`Go to ${link.label}`}
            >
              {link.label}
            </Link>
          ))}
        </dialog>
        <ul className="hidden md:flex font-manrope">
          {navLinks.map((link) => (
            <li key={link.href} className="hover:text-tan">
              <a
                href={link.href}
                className="m-2 font-bold lg:text-lg"
                aria-label={`Go to ${link.label}`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
