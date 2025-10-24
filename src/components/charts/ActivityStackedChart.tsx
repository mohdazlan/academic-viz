import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getGradeClassName } from '@/utils/csvParser';

interface ActivityStackedChartProps {
  data: Array<{ 
    gradeClass: number; 
    sports: number; 
    music: number; 
    volunteering: number;
  }>;
}

export const ActivityStackedChart = ({ data }: ActivityStackedChartProps) => {
  const aggregatedData = [0, 1, 2, 3, 4].map(grade => {
    const gradeStudents = data.filter(s => s.gradeClass === grade);
    
    return {
      grade: getGradeClassName(grade),
      sports: gradeStudents.filter(s => s.sports === 1).length,
      music: gradeStudents.filter(s => s.music === 1).length,
      volunteering: gradeStudents.filter(s => s.volunteering === 1).length
    };
  });

  return (
    <Card className="card-glow border-border/50">
      <CardHeader>
        <CardTitle className="text-lg">Activity Participation by Grade</CardTitle>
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
              label={{ value: 'Students', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(var(--card))', 
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px'
              }}
            />
            <Legend />
            <Bar dataKey="sports" stackId="a" fill="hsl(var(--chart-3))" name="Sports" />
            <Bar dataKey="music" stackId="a" fill="hsl(var(--chart-4))" name="Music" />
            <Bar dataKey="volunteering" stackId="a" fill="hsl(var(--chart-5))" name="Volunteering" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
