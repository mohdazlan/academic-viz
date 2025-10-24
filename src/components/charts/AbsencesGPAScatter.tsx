import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ZAxis, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface AbsencesGPAScatterProps {
  data: Array<{ absences: number; gpa: number }>;
}

export const AbsencesGPAScatter = ({ data }: AbsencesGPAScatterProps) => {
  const scatterData = data.map(item => ({
    absences: item.absences,
    gpa: parseFloat(item.gpa.toFixed(2)),
    z: 100
  }));

  return (
    <Card className="card-glow border-border/50">
      <CardHeader>
        <CardTitle className="text-lg">Absences vs GPA</CardTitle>
        <p className="text-sm text-muted-foreground">
          Exploring the relationship between class attendance and academic success
        </p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              type="number" 
              dataKey="absences" 
              name="Absences"
              stroke="hsl(var(--muted-foreground))"
              label={{ value: 'Number of Absences', position: 'insideBottom', offset: -5 }}
            />
            <YAxis 
              type="number" 
              dataKey="gpa" 
              name="GPA"
              stroke="hsl(var(--muted-foreground))"
              label={{ value: 'GPA', angle: -90, position: 'insideLeft' }}
              domain={[0, 4]}
            />
            <ZAxis type="number" dataKey="z" range={[60, 60]} />
            <Tooltip 
              cursor={{ strokeDasharray: '3 3' }}
              contentStyle={{ 
                backgroundColor: 'hsl(var(--card))', 
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px'
              }}
              formatter={(value: any, name: string) => [
                typeof value === 'number' ? value.toFixed(2) : value,
                name === 'gpa' ? 'GPA' : 'Absences'
              ]}
            />
            <Legend />
            <Scatter 
              name="Students" 
              data={scatterData} 
              fill="hsl(var(--chart-2))"
              fillOpacity={0.7}
            />
          </ScatterChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
