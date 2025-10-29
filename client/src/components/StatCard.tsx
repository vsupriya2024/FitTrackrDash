import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { ArrowUp, ArrowDown } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  iconColor?: string;
}

export default function StatCard({ 
  title, 
  value, 
  unit, 
  icon: Icon, 
  trend,
  iconColor = "text-primary"
}: StatCardProps) {
  return (
    <Card className="p-6 hover-elevate">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-2">
            {title}
          </p>
          <div className="flex items-baseline gap-1">
            <h3 className="text-4xl font-bold tabular-nums">
              {value}
            </h3>
            {unit && (
              <span className="text-lg text-muted-foreground font-medium ml-1">
                {unit}
              </span>
            )}
          </div>
          {trend && (
            <div className="flex items-center gap-1 mt-2">
              {trend.isPositive ? (
                <ArrowUp className="h-4 w-4 text-chart-2" />
              ) : (
                <ArrowDown className="h-4 w-4 text-destructive" />
              )}
              <span className={`text-sm font-medium ${trend.isPositive ? 'text-chart-2' : 'text-destructive'}`}>
                {Math.abs(trend.value)}%
              </span>
              <span className="text-sm text-muted-foreground">vs last week</span>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-lg bg-muted ${iconColor}`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </Card>
  );
}
