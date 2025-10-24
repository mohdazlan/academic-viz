import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface TutoringImpactChartProps {
  data: Array<{ tutoring: number; gpa: number }>;
}

export const TutoringImpactChart = ({ data }: TutoringImpactChartProps) => {
  const withTutoring = data.filter(s => s.tutoring === 1);
  const withoutTutoring = data.filter(s => s.tutoring === 0);

  const chartData = [
    {
      category: 'With Tutoring',
      avgGPA: withTutoring.length > 0 
        ? parseFloat((withTutoring.reduce((sum, s) => sum + s.gpa, 0) / withTutoring.length).toFixed(2))
        : 0,
      students: withTutoring.length
    },
    {
      category: 'Without Tutoring',
      avgGPA: withoutTutoring.length > 0
        ? parseFloat((withoutTutoring.reduce((sum, s) => sum + s.gpa, 0) / withoutTutoring.length).toFixed(2))
        : 0,
      students: withoutTutoring.length
    }
  ];

  return (
    <Card className="card-glow border-border/50">
      <CardHeader>
        <CardTitle className="text-lg">Tutoring Impact on GPA</CardTitle>
        <p className="text-sm text-muted-foreground">
          Comparing academic performance with and without tutoring support
        </p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="category" 
              stroke="hsl(var(--muted-foreground))"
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
              fill="hsl(var(--chart-3))" 
              radius={[8, 8, 0, 0]}
              name="Average GPA"
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
