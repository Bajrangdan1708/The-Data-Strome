import React from "react";
import type { IllustrationType } from "@/types/catalog";

interface ProductIllustrationProps {
  type: IllustrationType;
  swatchHex: string;
  sku: string;
}

export const ProductIllustration = React.memo(function ProductIllustration({
  type,
  swatchHex,
  sku,
}: ProductIllustrationProps) {
  return (
    <svg
      viewBox="0 0 280 176"
      className="h-full w-full select-none"
      role="img"
      aria-label={`Technical line drawing for ${sku}`}
    >
      <defs>
        <pattern
          id={`grid-${sku}`}
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 16 0 L 0 0 0 16"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.08"
            strokeWidth="0.75"
          />
        </pattern>
      </defs>

      <rect width="280" height="176" fill={`url(#grid-${sku})`} />

      {/* Reference crosshair lines */}
      <line
        x1="140"
        y1="14"
        x2="140"
        y2="162"
        stroke="currentColor"
        strokeOpacity="0.12"
        strokeDasharray="3 3"
        strokeWidth="0.8"
      />
      <line
        x1="24"
        y1="88"
        x2="256"
        y2="88"
        stroke="currentColor"
        strokeOpacity="0.12"
        strokeDasharray="3 3"
        strokeWidth="0.8"
      />

      {type === "interface" && (
        <g>
          <rect
            x="56"
            y="54"
            width="168"
            height="68"
            fill={swatchHex}
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect
            x="64"
            y="62"
            width="152"
            height="52"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <circle
            cx="94"
            cy="88"
            r="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="94" cy="88" r="4" fill="currentColor" />
          <circle
            cx="134"
            cy="88"
            r="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="134" cy="88" r="4" fill="currentColor" />
          <circle
            cx="176"
            cy="88"
            r="11"
            fill={swatchHex}
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <line
            x1="176"
            y1="88"
            x2="182"
            y2="81"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
          <rect x="196" y="72" width="10" height="32" fill="currentColor" fillOpacity="0.2" />
          <rect x="198" y="84" width="6" height="18" fill="#B84A24" />
        </g>
      )}

      {type === "monitor" && (
        <g>
          <rect
            x="68"
            y="34"
            width="62"
            height="108"
            fill={swatchHex}
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect
            x="150"
            y="34"
            width="62"
            height="108"
            fill={swatchHex}
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          {[99, 181].map((cx) => (
            <g key={cx}>
              <circle
                cx={cx}
                cy="62"
                r="11"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <circle cx={cx} cy="62" r="3" fill="#B84A24" />
              <circle
                cx={cx}
                cy="106"
                r="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle
                cx={cx}
                cy="106"
                r="8"
                fill={swatchHex}
                fillOpacity="0.5"
                stroke="currentColor"
                strokeWidth="1"
              />
            </g>
          ))}
        </g>
      )}

      {type === "lamp" && (
        <g>
          <rect
            x="70"
            y="136"
            width="64"
            height="10"
            fill={swatchHex}
            fillOpacity="0.25"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line
            x1="96"
            y1="136"
            x2="128"
            y2="76"
            stroke="currentColor"
            strokeWidth="2.4"
          />
          <line
            x1="128"
            y1="76"
            x2="196"
            y2="52"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <circle cx="128" cy="76" r="5" fill="#B84A24" stroke="currentColor" strokeWidth="1.2" />
          <rect
            x="166"
            y="46"
            width="54"
            height="12"
            fill={swatchHex}
            fillOpacity="0.28"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line
            x1="172"
            y1="58"
            x2="162"
            y2="88"
            stroke="#B84A24"
            strokeOpacity="0.55"
            strokeDasharray="3 3"
          />
          <line
            x1="214"
            y1="58"
            x2="224"
            y2="88"
            stroke="#B84A24"
            strokeOpacity="0.55"
            strokeDasharray="3 3"
          />
        </g>
      )}

      {type === "keyboard" && (
        <g>
          <rect
            x="44"
            y="52"
            width="192"
            height="72"
            fill={swatchHex}
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          {[0, 1, 2, 3].map((row) =>
            Array.from({ length: 12 }).map((_, col) => {
              const isAccent = row === 0 && col === 0;
              const isSpace = row === 3 && col >= 3 && col <= 7;
              if (row === 3 && col > 3 && col <= 7) return null;
              return (
                <rect
                  key={`${row}-${col}`}
                  x={52 + col * 15}
                  y={60 + row * 15}
                  width={isSpace ? 72 : 12}
                  height={11}
                  fill={isAccent ? "#B84A24" : "currentColor"}
                  fillOpacity={isAccent ? 0.9 : 0.14}
                  stroke="currentColor"
                  strokeOpacity="0.65"
                  strokeWidth="0.9"
                />
              );
            })
          )}
        </g>
      )}

      {type === "knob" && (
        <g>
          <rect
            x="82"
            y="38"
            width="116"
            height="100"
            fill={swatchHex}
            fillOpacity="0.15"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle
            cx="140"
            cy="88"
            r="30"
            fill={swatchHex}
            fillOpacity="0.28"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle
            cx="140"
            cy="88"
            r="22"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.5"
            strokeWidth="1"
          />
          <line
            x1="140"
            y1="88"
            x2="155"
            y2="71"
            stroke="#B84A24"
            strokeWidth="2.2"
          />
          <rect x="92" y="122" width="12" height="8" fill="currentColor" fillOpacity="0.3" />
          <rect x="110" y="122" width="12" height="8" fill="currentColor" fillOpacity="0.3" />
          <rect x="158" y="122" width="12" height="8" fill="#B84A24" />
          <rect x="176" y="122" width="12" height="8" fill="currentColor" fillOpacity="0.3" />
        </g>
      )}

      {type === "caliper" && (
        <g>
          <rect
            x="40"
            y="78"
            width="200"
            height="16"
            fill={swatchHex}
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <polygon
            points="54,94 68,94 64,132 54,124"
            fill={swatchHex}
            fillOpacity="0.25"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <polygon
            points="96,94 110,94 110,124 100,132"
            fill={swatchHex}
            fillOpacity="0.25"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <rect
            x="92"
            y="66"
            width="52"
            height="28"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <rect x="98" y="72" width="40" height="12" fill="#B84A24" fillOpacity="0.22" stroke="currentColor" strokeWidth="0.9" />
          {Array.from({ length: 18 }).map((_, idx) => (
            <line
              key={idx}
              x1={68 + idx * 9}
              y1="78"
              x2={68 + idx * 9}
              y2={idx % 5 === 0 ? "86" : "83"}
              stroke="currentColor"
              strokeWidth="0.9"
            />
          ))}
        </g>
      )}

      {type === "scale" && (
        <g>
          <rect
            x="76"
            y="40"
            width="128"
            height="96"
            fill={swatchHex}
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect
            x="88"
            y="50"
            width="104"
            height="56"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <rect
            x="96"
            y="114"
            width="64"
            height="14"
            fill="currentColor"
            fillOpacity="0.15"
            stroke="currentColor"
            strokeWidth="1"
          />
          <rect x="172" y="114" width="18" height="14" fill="#B84A24" />
        </g>
      )}

      {type === "tray" && (
        <g>
          <rect
            x="48"
            y="58"
            width="184"
            height="60"
            fill={swatchHex}
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect
            x="56"
            y="66"
            width="78"
            height="44"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.65"
            strokeWidth="1.1"
          />
          <rect
            x="140"
            y="66"
            width="84"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.65"
            strokeWidth="1.1"
          />
          <rect
            x="140"
            y="90"
            width="84"
            height="20"
            fill="#B84A24"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeOpacity="0.65"
            strokeWidth="1.1"
          />
        </g>
      )}

      {type === "stand" && (
        <g>
          <rect
            x="64"
            y="124"
            width="152"
            height="12"
            fill={swatchHex}
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect
            x="102"
            y="44"
            width="12"
            height="80"
            fill={swatchHex}
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect
            x="166"
            y="44"
            width="12"
            height="80"
            fill={swatchHex}
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line
            x1="114"
            y1="56"
            x2="166"
            y2="56"
            stroke="#B84A24"
            strokeWidth="2"
          />
        </g>
      )}

      {type === "panel" && (
        <g>
          <rect
            x="64"
            y="36"
            width="72"
            height="50"
            fill={swatchHex}
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <rect
            x="144"
            y="36"
            width="72"
            height="50"
            fill={swatchHex}
            fillOpacity="0.28"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <rect
            x="64"
            y="92"
            width="72"
            height="50"
            fill={swatchHex}
            fillOpacity="0.28"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <rect
            x="144"
            y="92"
            width="72"
            height="50"
            fill="#B84A24"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </g>
      )}

      {/* Corner registration ticks */}
      <path d="M12 20V12H20" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
      <path d="M268 20V12H260" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
      <path d="M12 156V164H20" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
      <path d="M268 156V164H260" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
    </svg>
  );
});
