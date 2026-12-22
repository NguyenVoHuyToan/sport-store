import React from "react";

type BadgeVariant = "primary" | "secondary" | "success" | "danger" | "warning" | "neutral";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  pill?: boolean;
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "primary",
  pill = false,
  className = "",
}) => {
  const baseStyles = "inline-flex items-center px-3 py-1 text-[10px] font-black uppercase tracking-[0.1em]";
  
  const variants: Record<BadgeVariant, string> = {
    primary: "bg-primary/10 text-primary border border-primary/20",
    secondary: "bg-secondary/10 text-secondary border border-secondary/20",
    success: "bg-green-50 text-green-700 border border-green-100",
    danger: "bg-rose-50 text-rose-700 border border-rose-100",
    warning: "bg-amber-50 text-amber-700 border border-amber-100",
    neutral: "bg-neutral-100 text-neutral-600 border border-neutral-200",
  };

  const roundingStyles = pill ? "rounded-full" : "rounded-lg";

  return (
    <span className={`${baseStyles} ${variants[variant]} ${roundingStyles} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
