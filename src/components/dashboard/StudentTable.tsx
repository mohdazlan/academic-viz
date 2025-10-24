import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { StudentData, getGradeClassName } from '@/utils/csvParser';

interface StudentTableProps {
  data: StudentData[];
}

export const StudentTable = ({ data }: StudentTableProps) => {
  const topStudents = [...data]
    .sort((a, b) => b.GPA - a.GPA)
    .slice(0, 10);

  return (
    <Card className="card-glow border-border/50">
      <CardHeader>
        <CardTitle className="text-lg">Top 10 Students</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border border-border/50 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Student ID</TableHead>
                <TableHead>Age</TableHead>
                <TableHead>GPA</TableHead>
                <TableHead>Study Hours</TableHead>
                <TableHead>Absences</TableHead>
                <TableHead>Grade</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {topStudents.map((student) => (
                <TableRow key={student.StudentID}>
                  <TableCell className="font-medium">{student.StudentID}</TableCell>
                  <TableCell>{student.Age}</TableCell>
                  <TableCell className="text-primary font-semibold">
                    {student.GPA.toFixed(2)}
                  </TableCell>
                  <TableCell>{student.StudyTimeWeekly.toFixed(1)}h</TableCell>
                  <TableCell>{student.Absences}</TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                      student.GradeClass === 0 ? 'bg-green-500/10 text-green-500' :
                      student.GradeClass === 1 ? 'bg-blue-500/10 text-blue-500' :
                      student.GradeClass === 2 ? 'bg-yellow-500/10 text-yellow-500' :
                      student.GradeClass === 3 ? 'bg-orange-500/10 text-orange-500' :
                      'bg-red-500/10 text-red-500'
                    }`}>
                      {getGradeClassName(student.GradeClass)}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};
