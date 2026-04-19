import { Card } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";

interface Activity {
  id: string;
  name: string;
  role: string;
  activity: string;
  status: string;
  timestamp: string;
}

interface ActivityChartsProps {
  data: Activity[];
}

export const ActivityCharts = ({ data }: ActivityChartsProps) => {
  // Status distribution data
  const statusCounts = data.reduce((acc, item) => {
    const status = item.status.toLowerCase();
    acc[status] = (acc[status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const statusData = Object.entries(statusCounts).map(([name, value]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    value,
  }));

  // Role distribution data
  const roleCounts = data.reduce((acc, item) => {
    acc[item.role] = (acc[item.role] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const roleData = Object.entries(roleCounts).map(([name, value]) => ({
    name,
    value,
  }));

  const COLORS = {
    Normal: "hsl(150 100% 50%)",
    Suspicious: "hsl(35 100% 50%)",
    Anonymous: "hsl(0 85% 60%)",
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="p-6 bg-card border-border animate-fade-in">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Status Distribution
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={statusData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) =>
                `${name} ${(percent * 100).toFixed(0)}%`
              }
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {statusData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[entry.name as keyof typeof COLORS]}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(220 25% 10%)",
                border: "1px solid hsl(220 20% 20%)",
                borderRadius: "0.75rem",
                color: "hsl(210 40% 98%)",
              }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </Card>

      <Card className="p-6 bg-card border-border animate-fade-in" style={{ animationDelay: "0.1s" }}>
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Activities by Role
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={roleData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 20% 20%)" />
            <XAxis dataKey="name" stroke="hsl(215 20% 65%)" />
            <YAxis stroke="hsl(215 20% 65%)" />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(220 25% 10%)",
                border: "1px solid hsl(220 20% 20%)",
                borderRadius: "0.75rem",
                color: "hsl(210 40% 98%)",
              }}
            />
            <Bar dataKey="value" fill="hsl(188 100% 50%)" />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
};
