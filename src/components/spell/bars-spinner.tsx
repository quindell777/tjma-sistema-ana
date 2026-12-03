import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Spell BarsSpinner — o original usa `<style jsx>` (styled-jsx do Next.js), que não existe no Vite.
 * Mesma animação, com CSS escopado por prefixo e injetado uma única vez.
 */
const CSS = `
.spell-bars{height:var(--spinner-size,20px);width:var(--spinner-size,20px);display:inline-block}
.spell-bars__inner{position:relative;top:50%;left:50%;height:var(--spinner-size,20px);width:var(--spinner-size,20px)}
.spell-bars__bar{animation:spell-bars-fade 1.2s linear infinite;background:var(--spinner-color);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}
${Array.from({ length: 12 }, (_, i) => `.spell-bars__bar:nth-child(${i + 1}){animation-delay:${(-1.2 + i * 0.1).toFixed(1)}s;transform:rotate(${i === 0 ? "0.0001" : i * 30}deg) translate(146%)}`).join("\n")}
@keyframes spell-bars-fade{0%{opacity:1}100%{opacity:.15}}
@media (prefers-reduced-motion: reduce){.spell-bars__bar{animation-duration:2.4s}}
`;

let injected = false;
function useSpinnerStyles() {
  React.useInsertionEffect(() => {
    if (injected || typeof document === "undefined") return;
    const tag = document.createElement("style");
    tag.dataset.spell = "bars-spinner";
    tag.textContent = CSS;
    document.head.appendChild(tag);
    injected = true;
  }, []);
}

interface BarsSpinnerProps extends React.HTMLAttributes<HTMLSpanElement> {
  size?: number;
  color?: string;
  label?: string;
}

export const BarsSpinner = React.forwardRef<HTMLSpanElement, BarsSpinnerProps>(
  ({ className, size = 20, color = "currentColor", label = "Carregando", ...props }, ref) => {
    useSpinnerStyles();
    return (
      <span
        ref={ref}
        role="status"
        aria-label={label}
        className={cn("spell-bars", className)}
        style={{ ["--spinner-size" as string]: `${size}px`, ["--spinner-color" as string]: color }}
        {...props}
      >
        <span className="spell-bars__inner block">
          {Array.from({ length: 12 }, (_, i) => (
            <span className="spell-bars__bar block" key={i} />
          ))}
        </span>
      </span>
    );
  },
);

BarsSpinner.displayName = "SpellUI.BarsSpinner";

export type { BarsSpinnerProps };
