import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ZAxis } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface AbsencesScatterChartProps {
  data: Array<{ absences: number; gpa: number }>;
}

export const AbsencesScatterChart = ({ data }: AbsencesScatterChartProps) => {
  const scatterData = data.map(item => ({
    absences: item.absences,
    gpa: parseFloat(item.gpa.toFixed(2)),
    z: 100
  }));

  return (
    <Card className="card-glow border-border/50">
      <CardHeader>
        <CardTitle className="text-lg">Absences vs GPA Correlation</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              type="number" 
              dataKey="absences" 
              name="Absences"
              stroke="hsl(var(--muted-foreground))"
              label={{ value: 'Absences', position: 'insideBottom', offset: -5 }}
            />
            <YAxis 
              type="number" 
              dataKey="gpa" 
              name="GPA"
              stroke="hsl(var(--muted-foreground))"
              label={{ value: 'GPA', angle: -90, position: 'insideLeft' }}
            />
            <ZAxis type="number" dataKey="z" range={[50, 50]} />
            <Tooltip 
              cursor={{ strokeDasharray: '3 3' }}
              contentStyle={{ 
                backgroundColor: 'hsl(var(--card))', 
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px'
              }}
            />
            <Scatter 
              name="Students" 
              data={scatterData} 
              fill="hsl(var(--chart-1))"
              fillOpacity={0.6}
            />
          </ScatterChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
