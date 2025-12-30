import { cn } from "@/lib/utils";

interface SparkleProps {
  color?: "coral" | "teal" | "orange" | "white";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Sparkle({ color = "coral", size = "md", className }: SparkleProps) {
  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-10 h-10",
    lg: "w-16 h-16",
  };

  const colorClasses = {
    coral: "text-coral",
    teal: "text-teal",
    orange: "text-orange",
    white: "text-foreground/20",
  };

  return (
    <svg
      viewBox="0 0 100 100"
      className={cn(sizeClasses[size], colorClasses[color], "animate-sparkle", className)}
      fill="currentColor"
    >
      {/* 4-pointed star */}
      <path d="M50 0 L58 42 L100 50 L58 58 L50 100 L42 58 L0 50 L42 42 Z" />
    </svg>
  );
}

export function SparkleGroup({ className }: { className?: string }) {
  return (
    <div className={cn("absolute pointer-events-none", className)}>
      <Sparkle color="coral" size="lg" className="absolute -top-2 -left-2" />
      <Sparkle color="white" size="sm" className="absolute top-0 right-0" />
    </div>
  );
}

export function TealSparkle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={cn("w-12 h-12 text-teal animate-float", className)}
      fill="currentColor"
    >
      {/* Rounded cross/plus shape */}
      <path d="M35 5 Q50 0 65 5 L65 35 L95 35 Q100 50 95 65 L65 65 L65 95 Q50 100 35 95 L35 65 L5 65 Q0 50 5 35 L35 35 Z" />
    </svg>
  );
}
