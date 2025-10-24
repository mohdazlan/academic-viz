import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface StudyGPACorrelationProps {
  data: Array<{ studyTime: number; gpa: number }>;
}

export const StudyGPACorrelation = ({ data }: StudyGPACorrelationProps) => {
  // Create buckets for better visualization
  const buckets = Array.from({ length: 16 }, (_, i) => i * 2);
  
  const aggregatedData = buckets.map(bucket => {
    const studentsInBucket = data.filter(
      s => s.studyTime >= bucket && s.studyTime < bucket + 2
    );
    
    if (studentsInBucket.length === 0) return null;
    
    const avgGPA = studentsInBucket.reduce((sum, s) => sum + s.gpa, 0) / studentsInBucket.length;
    
    return {
      studyTime: `${bucket}-${bucket + 2}h`,
      avgGPA: parseFloat(avgGPA.toFixed(2)),
      count: studentsInBucket.length
    };
  }).filter(Boolean);

  return (
    <Card className="card-glow border-border/50">
      <CardHeader>
        <CardTitle className="text-lg">Study Time Impact on GPA</CardTitle>
        <p className="text-sm text-muted-foreground">
          Correlation between weekly study hours and academic performance
        </p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={aggregatedData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="studyTime" 
              stroke="hsl(var(--muted-foreground))"
              label={{ value: 'Weekly Study Hours', position: 'insideBottom', offset: -5 }}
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
            <Line 
              type="monotone" 
              dataKey="avgGPA" 
              stroke="hsl(var(--chart-1))" 
              strokeWidth={3}
              dot={{ fill: 'hsl(var(--chart-1))', r: 5 }}
              name="Average GPA"
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
