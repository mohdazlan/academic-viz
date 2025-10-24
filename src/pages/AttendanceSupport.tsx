import { useEffect, useState } from 'react';
import { Sidebar } from '@/components/dashboard/Sidebar';
import { useData } from '@/contexts/DataContext';
import { getGradeClassName, getParentalEducationLabel, StudentData } from '@/utils/csvParser';
import { MetricCard } from '@/components/dashboard/MetricCard';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { AlertCircle, BookOpen, Heart, UserX, TrendingUp } from 'lucide-react';

const AttendanceSupport = () => {
  const { data: students, loading } = useData();
  const [filteredData, setFilteredData] = useState<StudentData[]>([]);

  useEffect(() => {
    if (!loading) {
      setFilteredData(students);
    }
  }, [loading, students]);

  if (loading) {
    return <div className="flex items-center justify-center h-screen"><p>Loading...</p></div>;
  }

  if (filteredData.length === 0) {
    return (
      <div className="flex min-h-screen w-full">
        <Sidebar />
        <main className="flex-1 overflow-y-auto bg-background">
          <div className="p-8">
            <h2 className="text-3xl font-bold tracking-tight text-gradient">
              Attendance & Parental Support
            </h2>
            <p className="text-muted-foreground mt-2">
              No data available to display.
            </p>
          </div>
        </main>
      </div>
    );
  }

  // Metrics Calculations
  const avgAbsences = (filteredData.reduce((acc, s) => acc + s.Absences, 0) / filteredData.length).toFixed(2);
  const tutoringRate = ((filteredData.filter(s => s.Tutoring === 1).length / filteredData.length) * 100).toFixed(2);
  const avgParentalSupport = (filteredData.reduce((acc, s) => acc + s.ParentalSupport, 0) / filteredData.length).toFixed(2);

  const gpaBySupport = filteredData.reduce((acc, s) => {
    const supportLevel = getParentalEducationLabel(s.ParentalSupport);
    if (!acc[supportLevel]) {
      acc[supportLevel] = { totalGpa: 0, count: 0, withTutoring: { totalGpa: 0, count: 0 }, withoutTutoring: { totalGpa: 0, count: 0 } };
    }
    acc[supportLevel].totalGpa += s.GPA;
    acc[supportLevel].count++;

    if (s.Tutoring === 1) {
      acc[supportLevel].withTutoring.totalGpa += s.GPA;
      acc[supportLevel].withTutoring.count++;
    } else {
      acc[supportLevel].withoutTutoring.totalGpa += s.GPA;
      acc[supportLevel].withoutTutoring.count++;
    }

    return acc;
  }, {} as { [key: string]: { totalGpa: number, count: number, withTutoring: { totalGpa: number, count: number }, withoutTutoring: { totalGpa: number, count: number } } });

  const avgGpaBySupportData = Object.keys(gpaBySupport).map(key => ({
    supportLevel: key,
    avgGpa: (gpaBySupport[key].totalGpa / gpaBySupport[key].count).toFixed(2),
    gpaWithTutoring: gpaBySupport[key].withTutoring.count > 0 ? (gpaBySupport[key].withTutoring.totalGpa / gpaBySupport[key].withTutoring.count).toFixed(2) : 0,
    gpaWithoutTutoring: gpaBySupport[key].withoutTutoring.count > 0 ? (gpaBySupport[key].withoutTutoring.totalGpa / gpaBySupport[key].withoutTutoring.count).toFixed(2) : 0,
  }));

  const topSupportLevel = avgGpaBySupportData.sort((a, b) => Number(b.avgGpa) - Number(a.avgGpa))[0];

  const tutoringByGrade = filteredData.reduce((acc, s) => {
    const grade = getGradeClassName(s.GradeClass);
    if (!acc[grade]) {
      acc[grade] = { total: 0, withTutoring: 0 };
    }
    acc[grade].total++;
    if (s.Tutoring === 1) {
      acc[grade].withTutoring++;
    }
    return acc;
  }, {} as { [key: string]: { total: number, withTutoring: number } });

  const tutoringByGradeData = Object.keys(tutoringByGrade).map(key => ({
    name: key,
    value: (tutoringByGrade[key].withTutoring / tutoringByGrade[key].total) * 100
  }));

  const absencesGpa = filteredData.map(s => ({ absences: s.Absences, gpa: s.GPA }));

  const absencesBySupport = filteredData.reduce((acc, s) => {
    const supportLevel = getParentalEducationLabel(s.ParentalSupport);
    if (!acc[supportLevel]) {
      acc[supportLevel] = { totalAbsences: 0, count: 0 };
    }
    acc[supportLevel].totalAbsences += s.Absences;
    acc[supportLevel].count++;
    return acc;
  }, {} as { [key: string]: { totalAbsences: number, count: number } });

  const avgAbsencesBySupportData = Object.keys(absencesBySupport).map(key => ({
    supportLevel: key,
    avgAbsences: (absencesBySupport[key].totalAbsences / absencesBySupport[key].count).toFixed(2)
  }));

  const topStudents = filteredData.sort((a, b) => b.GPA - a.GPA).slice(0, 5);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF'];

  return (
    <div className="flex min-h-screen w-full">
      <Sidebar />
      <main className="flex-1 overflow-y-auto bg-background">
        <div className="p-8 space-y-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-gradient">
              Attendance & Parental Support
            </h2>
            <p className="text-muted-foreground mt-2">
              Exploring the impact of attendance and support on academic success.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <MetricCard title="Average Absences" value={avgAbsences} icon={UserX} />
            <MetricCard title="Tutoring Participation" value={`${tutoringRate}%`} icon={BookOpen} />
            <MetricCard title="Avg Parental Support" value={avgParentalSupport} icon={Heart} />
            <MetricCard title="Top GPA by Support" value={`${topSupportLevel?.supportLevel} (${topSupportLevel?.avgGpa})`} icon={TrendingUp} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Avg GPA by Parental Support</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={avgGpaBySupportData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="supportLevel" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="gpaWithTutoring" stackId="a" fill="#8884d8" name="With Tutoring" />
                    <Bar dataKey="gpaWithoutTutoring" stackId="a" fill="#82ca9d" name="Without Tutoring" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Tutoring Participation by Grade</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={tutoringByGradeData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label>
                      {tutoringByGradeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `${(value as number).toFixed(2)}%`} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Absences vs GPA Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={absencesGpa}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="absences" type="number" name="Absences" />
                    <YAxis dataKey="gpa" name="GPA" />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="gpa" stroke="#8884d8" dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Absences by Parental Support</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={avgAbsencesBySupportData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="supportLevel" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="avgAbsences" fill="#82ca9d" name="Avg Absences" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center"><AlertCircle className="mr-2" /> Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Fewer absences and higher parental support levels generally correlate with higher GPA. Tutoring appears to have a positive impact on GPA across all support levels.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Top Students</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Absences</TableHead>
                    <TableHead>Parental Support</TableHead>
                    <TableHead>Tutoring</TableHead>
                    <TableHead>GPA</TableHead>
                    <TableHead>Grade</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {topStudents.map(student => (
                    <TableRow key={student.StudentID}>
                      <TableCell>{student.Absences}</TableCell>
                      <TableCell>{getParentalEducationLabel(student.ParentalSupport)}</TableCell>
                      <TableCell>{student.Tutoring === 1 ? 'Yes' : 'No'}</TableCell>
                      <TableCell>{student.GPA.toFixed(2)}</TableCell>
                      <TableCell>{getGradeClassName(student.GradeClass)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

        </div>
      </main>
    </div>
  );
};

export default AttendanceSupport;

