"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";

export function ProfilePortrait() {
  const portraitRef = useRef<HTMLDivElement>(null);
  const illustrationRef = useRef<HTMLImageElement>(null);
  const [showIllustration, setShowIllustration] = useState(false);

  useEffect(() => {
    const portrait = portraitRef.current;
    const illustration = illustrationRef.current;
    if (!portrait || !illustration) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animation: Animation | undefined;
    let interval: number | undefined;
    let swapTimer: number | undefined;
    let active = true;
    const swap = () => setShowIllustration((visible) => !visible);

    const flip = () => {
      if (reducedMotion.matches || typeof portrait.animate !== "function") {
        swap();
        return;
      }

      animation?.cancel();
      animation = portrait.animate(
        [{ transform: "scaleX(1)" }, { transform: "scaleX(0.35)" }, { transform: "scaleX(1)" }],
        { duration: 360, easing: "ease-in-out" },
      );
      swapTimer = window.setTimeout(swap, 180);
    };

    void illustration.decode().then(() => {
      if (active && illustration.naturalWidth > 0) {
        interval = window.setInterval(flip, 6000);
      }
    }).catch(() => {
      // Keep the original photo visible if the illustration cannot be decoded.
    });

    return () => {
      active = false;
      window.clearInterval(interval);
      window.clearTimeout(swapTimer);
      animation?.cancel();
    };
  }, []);

  return (
    <div className="hero-portrait" role="img" aria-label={`Photograph and illustrated avatar of ${profile.name}`}>
      <div ref={portraitRef} className="hero-portrait-rotor" data-face={showIllustration ? "illustration" : "photo"}>
        <Image
          src={profile.photo}
          alt=""
          width={100}
          height={100}
          priority
          unoptimized
          className="hero-portrait-face"
          style={{ visibility: showIllustration ? "hidden" : "visible" }}
        />
        <Image
          ref={illustrationRef}
          src={profile.illustratedPhoto}
          alt=""
          width={100}
          height={100}
          loading="eager"
          unoptimized
          className="hero-portrait-face"
          style={{ visibility: showIllustration ? "visible" : "hidden" }}
        />
      </div>
    </div>
  );
}
