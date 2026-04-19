import { useState } from "react";
import { FileUpload } from "@/components/FileUpload";
import { SummaryStats } from "@/components/SummaryStats";
import { AIInsights } from "@/components/AIInsights";
import { ActivityTable } from "@/components/ActivityTable";
import { ActivityCharts } from "@/components/ActivityCharts";
import { RiskMeter } from "@/components/RiskMeter";
import { Button } from "@/components/ui/button";
import { Shield, RefreshCw } from "lucide-react";

interface Activity {
  id: string;
  name: string;
  role: string;
  activity: string;
  status: string;
  timestamp: string;
}

const Index = () => {
  const [data, setData] = useState<Activity[]>([]);

  const handleFileUpload = (jsonData: Activity[]) => {
    setData(jsonData);
  };

  const handleReset = () => {
    setData([]);
  };

  // Calculate statistics
  const totalUsers = new Set(data.map((item) => item.name)).size;
  const suspiciousCount = data.filter(
    (item) => item.status.toLowerCase() === "suspicious"
  ).length;
  const anonymousCount = data.filter(
    (item) => item.status.toLowerCase() === "anonymous"
  ).length;
  const normalCount = data.filter(
    (item) => item.status.toLowerCase() === "normal"
  ).length;

  // Calculate risk scores for employees
  const employeeRisks = data.reduce((acc, item) => {
    if (!acc[item.name]) {
      acc[item.name] = { total: 0, risky: 0 };
    }
    acc[item.name].total += 1;
    if (item.status.toLowerCase() !== "normal") {
      acc[item.name].risky += 1;
    }
    return acc;
  }, {} as Record<string, { total: number; risky: number }>);

  const riskScores = Object.entries(employeeRisks)
    .map(([name, counts]) => ({
      name,
      score: Math.round((counts.risky / counts.total) * 100),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);

  const topRiskEmployee = riskScores[0]?.name;

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-primary/10 shadow-neon">
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                Insider Threat Detector
              </h1>
              <p className="text-muted-foreground">
                AI-powered security monitoring dashboard
              </p>
            </div>
          </div>
          {data.length > 0 && (
            <Button
              onClick={handleReset}
              variant="outline"
              className="border-primary/50 hover:bg-primary/10"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Reset
            </Button>
          )}
        </div>

        {data.length === 0 ? (
          <FileUpload onFileUpload={handleFileUpload} />
        ) : (
          <>
            {/* AI Insights */}
            <AIInsights
              suspiciousCount={suspiciousCount}
              anonymousCount={anonymousCount}
              topRiskEmployee={topRiskEmployee}
            />

            {/* Summary Stats */}
            <SummaryStats
              totalUsers={totalUsers}
              suspiciousCount={suspiciousCount}
              anonymousCount={anonymousCount}
              normalCount={normalCount}
            />

            {/* Charts */}
            <ActivityCharts data={data} />

            {/* Risk Meters */}
            {riskScores.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">
                  Employee Risk Assessment
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {riskScores.map((employee, index) => (
                    <div
                      key={employee.name}
                      className="animate-slide-up"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <RiskMeter name={employee.name} riskScore={employee.score} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Activity Table */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">
                Activity Log
              </h2>
              <ActivityTable data={data} />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Index;
