"use client";

import { useState } from "react";
import Image from "next/image";
import { FaArrowRight, FaPause, FaPlay } from "react-icons/fa";
import KineticTextReveal from "./KineticTextReveal";
import SectionTitle from "./SectionTitle";

const photographs = [
  {
    src: "ikea-sunset.jpg",
    alt: "IKEA signboard at sunset",
    width: 1024,
    height: 1820,
  },
  {
    src: "pink-blossom.jpg",
    alt: "Pink blossoms against the sky",
    width: 1024,
    height: 1820,
  },
  {
    src: "brown-vase.jpg",
    alt: "Vase in warm brown tones",
    width: 1024,
    height: 1365,
  },
  {
    src: "sunbeams-through-trees.jpg",
    alt: "Sunbeams filtering through trees",
    width: 1024,
    height: 1910,
  },
  { src: "husky.jpg", alt: "Husky in a grassy field", width: 1024, height: 1366 },
  {
    src: "fireworks.jpg",
    alt: "Fireworks over a night event",
    width: 1024,
    height: 1804,
  },
  { src: "taj-hotel.jpg", alt: "The New Taj hotel", width: 1024, height: 1365 },
  {
    src: "paragliding.jpg",
    alt: "Paraglider above the landscape",
    width: 1024,
    height: 1365,
  },
  {
    src: "birds-nest-tree-bw.jpg",
    alt: "A tree and bird's nest in black and white",
    width: 1024,
    height: 768,
  },
];

function PhotoSet({ duplicate = false }: { duplicate?: boolean }) {
  return photographs.map(({ src, alt, width, height }) => {
    const isLandscapeTree = src === "birds-nest-tree-bw.jpg";
    const mobileWidth = Math.round((width / height) * 310);
    const desktopWidth = Math.round((width / height) * 390);
    const sizes = isLandscapeTree
      ? "(max-width: 760px) 413px, 520px"
      : `(max-width: 760px) min(78vw, ${mobileWidth}px), min(75vw, ${desktopWidth}px)`;

    return (
      <div className="photography-photo" key={`${duplicate ? "copy-" : ""}${src}`}>
        <Image
          src={`/photography/${src}`}
          width={width}
          height={height}
          sizes={sizes}
          loading="lazy"
          alt={duplicate ? "" : alt}
          className={isLandscapeTree ? "photography-photo--fit-height" : undefined}
        />
      </div>
    );
  });
}

export default function Photography() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section
      id="photography"
      className="anchor-section photography-section md:px-15 md:py-8 px-8 py-6 xl:px-40 xl:py-9 lg:px-30 lg:py-7 border-b border-border-sand"
      aria-labelledby="photography-title"
    >
      <div className="photography-inner">
        <SectionTitle text="BEYOND THE SCREEN" />
        <div className="photography-heading-row">
          <div className="lg:px-6">
            <h2 id="photography-title" className="font-barlowcondensed font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight pt-3 text-brown [text-wrap:balance]">
              <KineticTextReveal text="THROUGH MY LENS" />
            </h2>
          </div>
          <a className="photography-link font-manrope font-black text-md text-tan" href="https://aswinsankartk.pixieset.com/aswinsankartk/">
            VIEW MORE <FaArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="photography-inner lg:px-6">
        <div className="photography-gallery relative" role="region" aria-label="Photography gallery">
          <button
            type="button"
            id="photo-carousel-control"
            aria-label={isPaused ? "Resume photo carousel" : "Pause photo carousel"}
            aria-controls="photo-carousel-track"
            onClick={() => setIsPaused((paused) => !paused)}
            className="absolute right-3 top-3 z-20 grid size-11 place-items-center rounded-sm border border-border-sand bg-sand/95 text-brown shadow-sm transition-colors hover:bg-dark-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tan"
          >
            {isPaused ? <FaPlay aria-hidden="true" size={14} /> : <FaPause aria-hidden="true" size={14} />}
          </button>
          <div id="photo-carousel-track" className={`photography-track${isPaused ? " is-paused" : ""}`}>
            <div className="photography-set"><PhotoSet /></div>
            <div className="photography-set" aria-hidden="true"><PhotoSet duplicate /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

