import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface GPALineChartProps {
  data: Array<{ studyTime: number; gpa: number }>;
}

export const GPALineChart = ({ data }: GPALineChartProps) => {
  const aggregatedData = data.reduce((acc: any[], curr) => {
    const studyBucket = Math.floor(curr.studyTime / 2) * 2;
    const existing = acc.find(item => item.studyTime === studyBucket);
    
    if (existing) {
      existing.totalGPA += curr.gpa;
      existing.count += 1;
      existing.avgGPA = existing.totalGPA / existing.count;
    } else {
      acc.push({
        studyTime: studyBucket,
        avgGPA: curr.gpa,
        totalGPA: curr.gpa,
        count: 1
      });
    }
    
    return acc;
  }, []).sort((a, b) => a.studyTime - b.studyTime);

  return (
    <Card className="card-glow border-border/50">
      <CardHeader>
        <CardTitle className="text-lg">GPA vs Study Time (Weekly)</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={aggregatedData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="studyTime" 
              stroke="hsl(var(--muted-foreground))"
              label={{ value: 'Study Hours', position: 'insideBottom', offset: -5 }}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              label={{ value: 'Average GPA', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(var(--card))', 
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px'
              }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="avgGPA" 
              stroke="hsl(var(--chart-1))" 
              strokeWidth={2}
              dot={{ fill: 'hsl(var(--chart-1))' }}
              name="Average GPA"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
