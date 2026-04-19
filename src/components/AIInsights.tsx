import { Brain, AlertTriangle } from "lucide-react";
import { Card } from "@/components/ui/card";

interface AIInsightsProps {
  suspiciousCount: number;
  anonymousCount: number;
  topRiskEmployee?: string;
}

export const AIInsights = ({
  suspiciousCount,
  anonymousCount,
  topRiskEmployee,
}: AIInsightsProps) => {
  const totalThreats = suspiciousCount + anonymousCount;

  return (
    <Card className="p-6 bg-gradient-glow border-primary/50 shadow-glow animate-pulse-glow">
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-lg bg-primary/10">
          <Brain className="h-8 w-8 text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
            AI Threat Analysis
            {totalThreats > 0 && (
              <AlertTriangle className="h-5 w-5 text-warning animate-pulse" />
            )}
          </h3>
          {totalThreats > 0 ? (
            <div className="space-y-2">
              <p className="text-foreground">
                ⚠️ <span className="font-semibold text-warning">{totalThreats}</span>{" "}
                potential threat{totalThreats !== 1 ? "s" : ""} detected today.
              </p>
              {suspiciousCount > 0 && (
                <p className="text-sm text-muted-foreground">
                  • {suspiciousCount} suspicious activity pattern{suspiciousCount !== 1 ? "s" : ""}
                </p>
              )}
              {anonymousCount > 0 && (
                <p className="text-sm text-muted-foreground">
                  • {anonymousCount} anonymous action{anonymousCount !== 1 ? "s" : ""}
                </p>
              )}
              {topRiskEmployee && (
                <p className="text-sm text-destructive font-medium mt-3">
                  🔴 Highest risk: {topRiskEmployee}
                </p>
              )}
            </div>
          ) : (
            <p className="text-success">
              ✓ All systems normal. No threats detected.
            </p>
          )}
        </div>
      </div>
    </Card>
  );
};
