import { Shield, AlertTriangle, CheckCircle, Users } from "lucide-react";
import { Card } from "@/components/ui/card";

interface SummaryStatsProps {
  totalUsers: number;
  suspiciousCount: number;
  anonymousCount: number;
  normalCount: number;
}

export const SummaryStats = ({
  totalUsers,
  suspiciousCount,
  anonymousCount,
  normalCount,
}: SummaryStatsProps) => {
  const stats = [
    {
      title: "Total Users",
      value: totalUsers,
      icon: Users,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Suspicious",
      value: suspiciousCount,
      icon: AlertTriangle,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
    {
      title: "Anonymous",
      value: anonymousCount,
      icon: Shield,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
    },
    {
      title: "Normal",
      value: normalCount,
      icon: CheckCircle,
      color: "text-success",
      bgColor: "bg-success/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card
          key={stat.title}
          className="p-6 bg-card border-border hover:border-primary/50 transition-all hover:shadow-neon animate-slide-up"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
              <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
            </div>
            <div className={`p-3 rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`h-8 w-8 ${stat.color}`} />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};
