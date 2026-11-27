"use client";

import Image from "next/image";
import { ChevronsLeftRight } from "lucide-react";
import { useState, type CSSProperties } from "react";

export function RadarComparison() {
  const [split, setSplit] = useState(50);
  return (
    <figure className="radar-comparison">
      <div className="radar-frame" style={{ "--split": split + "%" } as CSSProperties}>
        <Image
          src="/images/majuli-radar.webp"
          alt="October radar acquisition of the Brahmaputra near Majuli"
          width={960}
          height={724}
          unoptimized
        />
        <Image
          className="july-scan"
          src="/images/majuli-july.webp"
          alt="July radar acquisition of the same river channels"
          width={960}
          height={724}
          unoptimized
        />
        <span className="comparison-rule" aria-hidden="true">
          <ChevronsLeftRight size={20} />
        </span>
        <input
          type="range"
          min="0"
          max="100"
          value={split}
          aria-label="Compare July and October radar images"
          aria-valuetext={`${split}% July image, ${100 - split}% October image`}
          onChange={(event) => setSplit(Number(event.target.value))}
        />
      </div>
      <figcaption>
        <span>22 Jul 2026</span>
        <span>Majuli · NISAR HH</span>
        <span>14 Oct 2026</span>
      </figcaption>
    </figure>
  );
}
