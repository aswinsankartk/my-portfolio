"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type ImageProps } from "next/image";

export default function AvatarReveal(props: ImageProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const [hasEnteredViewport, setHasEnteredViewport] = useState(false);

  useEffect(() => {
    const image = imageRef.current;
    if (!image) return;

    if (!Reflect.has(window, "IntersectionObserver")) {
      const frameId = window.requestAnimationFrame(() => {
        setHasEnteredViewport(true);
      });
      return () => window.cancelAnimationFrame(frameId);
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

    observer.observe(image);
    return () => observer.disconnect();
  }, []);

  return (
    <Image
      {...props}
      alt={props.alt}
      ref={imageRef}
      className={`avatar-reveal ${props.className ?? ""} ${hasEnteredViewport ? "animate-avatar-rise" : ""}`}
    />
  );
}
