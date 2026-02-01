import { LucideIcon } from "lucide-react";
import { useCountUp } from "@/hooks/useCountUp";

interface AnimatedStatProps {
  icon: LucideIcon;
  value: number;
  suffix?: string;
  label: string;
}

const AnimatedStat = ({ icon: Icon, value, suffix = "", label }: AnimatedStatProps) => {
  const { count, ref } = useCountUp({ end: value, duration: 2000 });

  return (
    <div ref={ref} className="text-center">
      <Icon className="w-6 h-6 text-primary mx-auto mb-2" />
      <div className="text-3xl md:text-4xl font-bold text-primary-foreground">
        {count}{suffix}
      </div>
      <div className="text-sm text-primary-foreground/60 mt-1">{label}</div>
    </div>
  );
};

export default AnimatedStat;
