import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ParentalSupportChartProps {
  data: Array<{ parentalSupport: number; gpa: number }>;
}

const supportLevels = ['None', 'Low', 'Moderate', 'High', 'Very High'];

export const ParentalSupportChart = ({ data }: ParentalSupportChartProps) => {
  const chartData = [0, 1, 2, 3, 4].map(level => {
    const studentsAtLevel = data.filter(s => s.parentalSupport === level);
    
    return {
      support: supportLevels[level],
      avgGPA: studentsAtLevel.length > 0
        ? parseFloat((studentsAtLevel.reduce((sum, s) => sum + s.gpa, 0) / studentsAtLevel.length).toFixed(2))
        : 0,
      students: studentsAtLevel.length
    };
  });

  return (
    <Card className="card-glow border-border/50">
      <CardHeader>
        <CardTitle className="text-lg">Parental Support vs GPA</CardTitle>
        <p className="text-sm text-muted-foreground">
          How different levels of parental involvement affect student performance
        </p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="support" 
              stroke="hsl(var(--muted-foreground))"
              angle={-15}
              textAnchor="end"
              height={60}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              label={{ value: 'Average GPA', angle: -90, position: 'insideLeft' }}
              domain={[0, 4]}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(var(--card))', 
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px'
              }}
            />
            <Legend />
            <Bar 
              dataKey="avgGPA" 
              fill="hsl(var(--chart-4))" 
              radius={[8, 8, 0, 0]}
              name="Average GPA"
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
