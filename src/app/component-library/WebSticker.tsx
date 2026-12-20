"use client";
import Image from "next/image";
import { CSSProperties, useState } from "react";

import { WebItem } from "../data/aboutWeb";

const sparkleColor = {
  yellow: "#E2B33C",
  green: "#5E7F3A",
  red: "#B83A32",
};

type WebStickerProps = {
  item: WebItem;
  active: boolean;
  panelId: string;
  onSelect: (id: string) => void;
};

export default function WebSticker({
  item,
  active,
  panelId,
  onSelect,
}: WebStickerProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const { x, y } = item;
  // Sparkles go on the outer side of the sticker, away from the hub.
  const sparkleOnLeft = x < 50;

  return (
    <button
      type="button"
      data-web-id={item.id}
      onClick={() => onSelect(item.id)}
      aria-pressed={active}
      aria-controls={panelId}
      aria-label={`${item.alt}: ${item.label}`}
      className="group absolute z-10 aspect-square w-[17%] -translate-1/2 cursor-pointer rounded-2xl outline-offset-4 focus-visible:outline-2 focus-visible:outline-base-content sm:w-[15%]"
      style={{ left: `${x}%`, top: `${y}%` } as CSSProperties}
    >
      <span
        className={`sticker @container relative grid size-full place-items-center transition-[rotate,scale] duration-200 ease-out group-hover:rotate-0 group-hover:scale-110 group-focus-visible:scale-110 ${active ? "rotate-0 scale-110" : "rotate-(--tilt)"}`}
        style={{ "--tilt": `${item.tilt}deg` } as CSSProperties}
      >
        {imageFailed ? (
          <span className="text-[70cqw] leading-none" aria-hidden="true">
            {item.emoji}
          </span>
        ) : (
          <Image
            src={item.image}
            alt=""
            fill
            sizes="(max-width: 640px) 18vw, 180px"
            className="object-contain"
            onError={() => setImageFailed(true)}
          />
        )}
      </span>

      <svg
        viewBox="0 0 30 30"
        className={`pointer-events-none absolute top-[2%] w-[26%] ${sparkleOnLeft ? "left-[2%]" : "right-[2%] -scale-x-100"} transition-transform duration-200 group-hover:-translate-y-1`}
        aria-hidden="true"
      >
        <g
          stroke={sparkleColor[item.sparkle]}
          strokeWidth="3.2"
          strokeLinecap="round"
        >
          <line x1="15" y1="4" x2="17" y2="13" />
          <line x1="4" y1="12" x2="12" y2="17" />
          <line x1="26" y1="6" x2="21" y2="14" />
        </g>
      </svg>
    </button>
  );
}
