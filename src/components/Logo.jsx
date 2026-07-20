import { Home, Sparkles } from "lucide-react";
import { cn } from "../utils/helpers.js";

/** FamilyOS AI brand mark — a rounded gradient tile with a home + spark. */
export function LogoMark({ className, size = "md" }) {
  const sizes = {
    sm: "h-9 w-9 rounded-xl",
    md: "h-11 w-11 rounded-2xl",
    lg: "h-14 w-14 rounded-2xl",
  };
  const icon = { sm: 18, md: 22, lg: 28 };
  return (
    <div
      className={cn(
        "relative grid place-items-center bg-gradient-to-br from-brand-500 via-brand-600 to-indigo-600 text-white shadow-glow",
        sizes[size],
        className
      )}
    >
      <Home size={icon[size]} strokeWidth={2.4} />
      <Sparkles
        size={icon[size] * 0.5}
        className="absolute -right-1 -top-1 text-amber-300 drop-shadow"
        strokeWidth={2.6}
        fill="currentColor"
      />
    </div>
  );
}

export function Logo({ className, subtitle = true, size = "md" }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <LogoMark size={size} />
      <div className="leading-tight">
        <div className="font-display text-lg font-extrabold tracking-tight text-slate-900">
          Family<span className="gradient-text">OS</span>{" "}
          <span className="text-slate-400 font-bold">AI</span>
        </div>
        {subtitle && (
          <div className="text-[11px] font-medium text-slate-400">
            Your family, beautifully organized
          </div>
        )}
      </div>
    </div>
  );
}

export default Logo;
