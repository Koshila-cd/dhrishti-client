// src/components/FrameSVG.js
// Renders SVG spectacle frame shapes for display and AR overlay
import React from "react";

export function FrameSVG({ shape = "aviator", color = "#1a1a1a", size = 200, opacity = 1, style = {} }) {
  const w = size;
  const h = size * 0.55;
  const stroke = color;
  const sw = size * 0.022;

  const shapes = {
    aviator: (
      <svg width={w} height={h} viewBox="0 0 200 110" fill="none" xmlns="http://www.w3.org/2000/svg" style={style}>
        {/* Bridge */}
        <path d="M85 42 C90 36 110 36 115 42" stroke={stroke} strokeWidth={sw} fill="none" strokeLinecap="round"/>
        {/* Left lens — teardrop */}
        <path d="M20 30 C20 15 40 8 58 12 C76 16 84 30 80 50 C76 68 58 75 40 68 C22 60 20 46 20 30Z"
          stroke={stroke} strokeWidth={sw} fill="none" opacity={opacity}/>
        {/* Right lens */}
        <path d="M180 30 C180 15 160 8 142 12 C124 16 116 30 120 50 C124 68 142 75 160 68 C178 60 180 46 180 30Z"
          stroke={stroke} strokeWidth={sw} fill="none" opacity={opacity}/>
        {/* Temple hinges */}
        <line x1="20" y1="30" x2="8" y2="25" stroke={stroke} strokeWidth={sw * 0.8}/>
        <line x1="180" y1="30" x2="192" y2="25" stroke={stroke} strokeWidth={sw * 0.8}/>
        {/* Nose pads */}
        <circle cx="84" cy="44" r="2" fill={stroke} opacity={0.5}/>
        <circle cx="116" cy="44" r="2" fill={stroke} opacity={0.5}/>
      </svg>
    ),

    round: (
      <svg width={w} height={h} viewBox="0 0 200 110" fill="none" xmlns="http://www.w3.org/2000/svg" style={style}>
        <path d="M85 50 C90 42 110 42 115 50" stroke={stroke} strokeWidth={sw} fill="none" strokeLinecap="round"/>
        <circle cx="55" cy="52" r="32" stroke={stroke} strokeWidth={sw} fill="none"/>
        <circle cx="145" cy="52" r="32" stroke={stroke} strokeWidth={sw} fill="none"/>
        <line x1="23" y1="38" x2="8" y2="32" stroke={stroke} strokeWidth={sw * 0.8}/>
        <line x1="177" y1="38" x2="192" y2="32" stroke={stroke} strokeWidth={sw * 0.8}/>
        <circle cx="84" cy="52" r="2" fill={stroke} opacity={0.5}/>
        <circle cx="116" cy="52" r="2" fill={stroke} opacity={0.5}/>
      </svg>
    ),

    square: (
      <svg width={w} height={h} viewBox="0 0 200 110" fill="none" xmlns="http://www.w3.org/2000/svg" style={style}>
        <path d="M84 50 C88 44 112 44 116 50" stroke={stroke} strokeWidth={sw} fill="none" strokeLinecap="round"/>
        <rect x="18" y="22" width="66" height="52" rx="6" stroke={stroke} strokeWidth={sw} fill="none"/>
        <rect x="116" y="22" width="66" height="52" rx="6" stroke={stroke} strokeWidth={sw} fill="none"/>
        <line x1="18" y1="30" x2="6" y2="26" stroke={stroke} strokeWidth={sw * 0.8}/>
        <line x1="182" y1="30" x2="194" y2="26" stroke={stroke} strokeWidth={sw * 0.8}/>
        <circle cx="83" cy="52" r="2" fill={stroke} opacity={0.5}/>
        <circle cx="117" cy="52" r="2" fill={stroke} opacity={0.5}/>
      </svg>
    ),

    "cat-eye": (
      <svg width={w} height={h} viewBox="0 0 200 110" fill="none" xmlns="http://www.w3.org/2000/svg" style={style}>
        <path d="M84 50 C88 44 112 44 116 50" stroke={stroke} strokeWidth={sw} fill="none" strokeLinecap="round"/>
        {/* Cat-eye left — upswept outer corner */}
        <path d="M22 55 C20 38 30 20 52 18 C68 16 78 28 82 50 C78 65 58 72 40 68 C28 64 22 62 22 55Z"
          stroke={stroke} strokeWidth={sw} fill="none"/>
        {/* Cat-eye right */}
        <path d="M178 55 C180 38 170 20 148 18 C132 16 122 28 118 50 C122 65 142 72 160 68 C172 64 178 62 178 55Z"
          stroke={stroke} strokeWidth={sw} fill="none"/>
        <line x1="22" y1="48" x2="8" y2="36" stroke={stroke} strokeWidth={sw * 0.8}/>
        <line x1="178" y1="48" x2="192" y2="36" stroke={stroke} strokeWidth={sw * 0.8}/>
        <circle cx="82" cy="52" r="2" fill={stroke} opacity={0.5}/>
        <circle cx="118" cy="52" r="2" fill={stroke} opacity={0.5}/>
      </svg>
    ),

    rimless: (
      <svg width={w} height={h} viewBox="0 0 200 110" fill="none" xmlns="http://www.w3.org/2000/svg" style={style}>
        <path d="M84 50 C88 44 112 44 116 50" stroke={stroke} strokeWidth={sw * 0.8} fill="none" strokeLinecap="round"/>
        {/* Just the lens outline, very thin */}
        <ellipse cx="55" cy="52" rx="34" ry="26" stroke={stroke} strokeWidth={sw * 0.5} fill="none" strokeDasharray="3 2" opacity={0.7}/>
        <ellipse cx="145" cy="52" rx="34" ry="26" stroke={stroke} strokeWidth={sw * 0.5} fill="none" strokeDasharray="3 2" opacity={0.7}/>
        {/* Screws */}
        <circle cx="21" cy="40" r="2.5" fill={stroke}/>
        <circle cx="89" cy="40" r="2.5" fill={stroke}/>
        <circle cx="111" cy="40" r="2.5" fill={stroke}/>
        <circle cx="179" cy="40" r="2.5" fill={stroke}/>
        <line x1="21" y1="40" x2="8" y2="34" stroke={stroke} strokeWidth={sw * 0.7}/>
        <line x1="179" y1="40" x2="192" y2="34" stroke={stroke} strokeWidth={sw * 0.7}/>
        <circle cx="84" cy="52" r="2" fill={stroke} opacity={0.5}/>
        <circle cx="116" cy="52" r="2" fill={stroke} opacity={0.5}/>
      </svg>
    ),
  };

  return shapes[shape] || shapes.square;
}

// Product card display (larger, filled)
export function FrameDisplay({ shape = "square", color = "#1a1a1a", bgColor = "transparent" }) {
  const fill = color + "18"; // very transparent fill

  return (
    <div style={{
      width: "100%",
      height: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: bgColor,
    }}>
      <FrameSVG shape={shape} color={color} size={240} opacity={0.15} />
    </div>
  );
}
