import { Card } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

interface RiskMeterProps {
  name: string;
  riskScore: number; // 0-100
}

export const RiskMeter = ({ name, riskScore }: RiskMeterProps) => {
  const getRiskLevel = (score: number) => {
    if (score >= 70) return { level: "High", color: "text-destructive", bg: "bg-destructive" };
    if (score >= 40) return { level: "Medium", color: "text-warning", bg: "bg-warning" };
    return { level: "Low", color: "text-success", bg: "bg-success" };
  };

  const risk = getRiskLevel(riskScore);

  return (
    <Card className="p-4 bg-card border-border hover:border-primary/50 transition-all">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <div className="flex items-center gap-1">
          <AlertCircle className={`h-4 w-4 ${risk.color}`} />
          <span className={`text-xs font-semibold ${risk.color}`}>
            {risk.level}
          </span>
        </div>
      </div>
      <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
        <div
          className={`h-full ${risk.bg} transition-all duration-500 rounded-full`}
          style={{ width: `${riskScore}%` }}
        />
      </div>
      <div className="mt-2 text-xs text-muted-foreground text-right">
        {riskScore}% risk
      </div>
    </Card>
  );
};
