"use client";

import { useEffect, useRef, useState } from "react";

const glyphs = {
  I: ["11111", "00100", "00100", "00100", "00100", "00100", "00100", "00100", "11111"],
  L: ["10000", "10000", "10000", "10000", "10000", "10000", "10000", "10000", "11111"],
  E: ["11111", "10000", "10000", "10000", "11110", "10000", "10000", "10000", "11111"],
  M: ["10001", "11011", "11011", "10101", "10101", "10001", "10001", "10001", "10001"],
  O: ["01110", "11011", "10001", "10001", "10001", "10001", "10001", "11011", "01110"],
  N: ["10001", "11001", "11001", "10101", "10101", "10011", "10011", "10001", "10001"],
  A: ["01110", "11011", "10001", "10001", "11111", "10001", "10001", "10001", "10001"],
};

const letters = ["I", "L", "E", "M", "O", "N", "A"] as const;
const word = letters.join("");
const subdivisions = 4;
const pixelSize = 5;
const glyphWidth = glyphs.I[0].length;
const glyphHeight = glyphs.I.length;
const letterGap = 2;
const columns = (letters.length * (glyphWidth + letterGap) - letterGap) * subdivisions;
const width = columns * pixelSize;
const height = glyphHeight * subdivisions * pixelSize;

export function PixelWordmark() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    context.fillStyle = getComputedStyle(canvas).color;
    let nextColumn = 0;
    let frameId = 0;

    const drawThrough = (endColumn: number) => {
      if (endColumn < nextColumn) {
        context.clearRect(endColumn * pixelSize, 0, (nextColumn - endColumn) * pixelSize, height);
        nextColumn = endColumn;
      }

      while (nextColumn < endColumn) {
        const glyphColumn = Math.floor(nextColumn / subdivisions);
        const letterIndex = Math.floor(glyphColumn / (glyphWidth + letterGap));
        const letterColumn = glyphColumn % (glyphWidth + letterGap);
        const glyph = glyphs[letters[letterIndex]];

        glyph.forEach((row, index) => {
          if (row[letterColumn] !== "1") return;
          for (let cell = 0; cell < subdivisions; cell++) {
            context.fillRect(
              nextColumn * pixelSize,
              (index * subdivisions + cell) * pixelSize,
              pixelSize - 1,
              pixelSize - 1,
            );
          }
        });
        nextColumn++;
      }
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      frameId = 0;
      if (reducedMotion.matches) {
        drawThrough(columns);
        return;
      }

      const { top, height: displayHeight } = canvas.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      // Center the lettering in the scroll band so it finishes below the fixed navigation.
      const inset = Math.max(0, (viewportHeight * 0.45 - displayHeight) / 2);
      const progress = Math.max(0, Math.min(1 - (top - inset) / viewportHeight, 1));
      drawThrough(Math.round(progress * columns));
    };

    const scheduleUpdate = () => {
      if (!frameId) frameId = requestAnimationFrame(update);
    };

    context.clearRect(0, 0, width, height);
    update();
    setReady(true);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    reducedMotion.addEventListener("change", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      reducedMotion.removeEventListener("change", scheduleUpdate);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div className="mx-auto mt-14 w-full border-b border-border pb-12 text-foreground md:mt-16 md:pb-16">
      <div className="relative grid place-items-center" style={{ aspectRatio: `${width} / ${height}` }} role="img" aria-label={word}>
        {!ready && <span aria-hidden="true" className="absolute font-bold leading-none tracking-tight text-[clamp(2.25rem,12vw,8rem)]">{word}</span>}
        <canvas ref={canvasRef} width={width} height={height} aria-hidden="true" className="absolute inset-0 block size-full" />
      </div>
    </div>
  );
}
