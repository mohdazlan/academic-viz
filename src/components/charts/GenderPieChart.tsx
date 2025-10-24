import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface GenderPieChartProps {
  data: Array<{ gender: number }>;
}

const COLORS = ['hsl(var(--chart-2))', 'hsl(var(--chart-1))'];

export const GenderPieChart = ({ data }: GenderPieChartProps) => {
  const genderData = [
    {
      name: 'Female',
      value: data.filter(s => s.gender === 0).length,
      percentage: ((data.filter(s => s.gender === 0).length / data.length) * 100).toFixed(1)
    },
    {
      name: 'Male',
      value: data.filter(s => s.gender === 1).length,
      percentage: ((data.filter(s => s.gender === 1).length / data.length) * 100).toFixed(1)
    }
  ];

  return (
    <Card className="card-glow border-border/50">
      <CardHeader>
        <CardTitle className="text-lg">Gender Distribution</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={genderData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percentage }) => `${name}: ${percentage}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {genderData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(var(--card))', 
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px'
              }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
