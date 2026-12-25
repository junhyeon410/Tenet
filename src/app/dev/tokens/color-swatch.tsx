"use client";

import { useEffect, useRef } from "react";

// 브라우저에 실제로 적용된 값을 읽어 보여 준다 (globals.css가 맞게 들어갔는지 확인용)
function readValue(cssVar: string) {
  const probe = document.createElement("div");
  probe.style.backgroundColor = `var(${cssVar})`;
  document.body.appendChild(probe);
  const rgb = getComputedStyle(probe).backgroundColor;
  probe.remove();

  const parts = rgb.match(/[\d.]+/g)?.map(Number);
  if (!parts || parts.length < 3) return rgb;
  const hex =
    "#" +
    parts
      .slice(0, 3)
      .map((n) => n.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase();
  const alpha = parts[3];
  return alpha !== undefined && alpha < 1 ? `${hex} ${Math.round(alpha * 1000) / 10}%` : hex;
}

export function ColorSwatch({
  figma,
  cssVar,
  twClass,
}: {
  figma: string;
  cssVar: string;
  twClass: string;
}) {
  const valueRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (valueRef.current) valueRef.current.textContent = readValue(cssVar);
  }, [cssVar]);

  return (
    <li className="flex items-center gap-3 rounded-lg border border-border-subtle bg-bg-canvas p-3">
      <div
        aria-hidden="true"
        className="size-11 shrink-0 rounded-sm border border-border-subtle"
        style={{ backgroundColor: `var(${cssVar})` }}
      />
      <div className="min-w-0">
        <p className="text-title-sm text-text-primary">{figma}</p>
        <p className="text-label-sm text-text-tertiary">
          {cssVar} · {twClass}
        </p>
        <p ref={valueRef} className="text-label-sm text-text-secondary">
          값 읽는 중…
        </p>
      </div>
    </li>
  );
}
