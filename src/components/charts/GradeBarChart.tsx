import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getGradeClassName } from '@/utils/csvParser';

interface GradeBarChartProps {
  data: Array<{ gradeClass: number; gpa: number }>;
}

export const GradeBarChart = ({ data }: GradeBarChartProps) => {
  const aggregatedData = [0, 1, 2, 3, 4].map(grade => {
    const gradeStudents = data.filter(s => s.gradeClass === grade);
    const avgGPA = gradeStudents.length > 0
      ? gradeStudents.reduce((sum, s) => sum + s.gpa, 0) / gradeStudents.length
      : 0;
    
    return {
      grade: getGradeClassName(grade),
      avgGPA: parseFloat(avgGPA.toFixed(2)),
      count: gradeStudents.length
    };
  });

  return (
    <Card className="card-glow border-border/50">
      <CardHeader>
        <CardTitle className="text-lg">Average GPA by Grade Class</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={aggregatedData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="grade" 
              stroke="hsl(var(--muted-foreground))"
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
            <Bar 
              dataKey="avgGPA" 
              fill="hsl(var(--chart-2))" 
              radius={[8, 8, 0, 0]}
              name="Average GPA"
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
