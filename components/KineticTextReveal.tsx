"use client";

import { Fragment, useEffect, useRef, useState } from "react";

type KineticTextRevealProps = {
  text: string;
};

export default function KineticTextReveal({ text }: KineticTextRevealProps) {
  const textRef = useRef<HTMLSpanElement>(null);
  const [hasEnteredViewport, setHasEnteredViewport] = useState(false);
  const words = text.split(" ");

  useEffect(() => {
    const element = textRef.current;
    if (!element) return;

    if (!("IntersectionObserver" in window)) {
      setHasEnteredViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEnteredViewport(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span
        ref={textRef}
        aria-hidden="true"
        className={hasEnteredViewport ? "kinetic-text-reveal" : ""}
      >
        {words.map((word, index) => (
          <Fragment key={`${word}-${index}`}>
            <span
              className="kinetic-text-reveal__word"
              style={{ animationDelay: `${index * 70}ms` }}
            >
              {word}
            </span>
            {index < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </>
  );
}
