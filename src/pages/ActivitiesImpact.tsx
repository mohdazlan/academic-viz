import { useEffect, useState } from 'react';
import { Sidebar } from '@/components/dashboard/Sidebar';
import { useData } from '@/contexts/DataContext';
import { getGradeClassName, StudentData } from '@/utils/csvParser';
import { MetricCard } from '@/components/dashboard/MetricCard';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ScatterChart, Scatter, ZAxis } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { AlertCircle, Bike, Music, Users, TrendingUp } from 'lucide-react';

const ActivitiesImpact = () => {
  const { data: students, loading } = useData();
  const [filteredData, setFilteredData] = useState<StudentData[]>([]);

  useEffect(() => {
    if (!loading) {
      setFilteredData(students);
    }
  }, [loading, students]);

  if (loading || filteredData.length === 0) {
    return (
        <div className="flex min-h-screen w-full">
            <Sidebar />
            <main className="flex-1 overflow-y-auto bg-background">
                <div className="p-8">
                    <h2 className="text-3xl font-bold tracking-tight text-gradient">
                        Activities Impact
                    </h2>
                    <p className="text-muted-foreground mt-2">
                        {loading ? 'Loading...' : 'No data to display.'}
                    </p>
                </div>
            </main>
        </div>
    );
  }

  // Metrics
  const sportsRate = (filteredData.filter(s => s.Sports === 1).length / filteredData.length * 100).toFixed(2);
  const musicRate = (filteredData.filter(s => s.Music === 1).length / filteredData.length * 100).toFixed(2);
  const volunteeringRate = (filteredData.filter(s => s.Volunteering === 1).length / filteredData.length * 100).toFixed(2);
  const activeStudents = filteredData.filter(s => s.Extracurricular === 1);
  const inactiveStudents = filteredData.filter(s => s.Extracurricular === 0);
  const avgGpaActive = activeStudents.length > 0 ? (activeStudents.reduce((acc, s) => acc + s.GPA, 0) / activeStudents.length).toFixed(2) : '0.00';
  const avgGpaInactive = inactiveStudents.length > 0 ? (inactiveStudents.reduce((acc, s) => acc + s.GPA, 0) / inactiveStudents.length).toFixed(2) : '0.00';

  // GPA by Activity
  const gpaByActivity = [
    { name: 'Sports', avgGpa: (filteredData.filter(s => s.Sports === 1).reduce((acc, s) => acc + s.GPA, 0) / filteredData.filter(s => s.Sports === 1).length).toFixed(2) },
    { name: 'Music', avgGpa: (filteredData.filter(s => s.Music === 1).reduce((acc, s) => acc + s.GPA, 0) / filteredData.filter(s => s.Music === 1).length).toFixed(2) },
    { name: 'Volunteering', avgGpa: (filteredData.filter(s => s.Volunteering === 1).reduce((acc, s) => acc + s.GPA, 0) / filteredData.filter(s => s.Volunteering === 1).length).toFixed(2) },
  ];

  // Participation by Grade
  const participationByGrade = ['A', 'B', 'C', 'D', 'F'].map((grade, i) => ({
    grade,
    Sports: filteredData.filter(s => s.GradeClass === i && s.Sports === 1).length,
    Music: filteredData.filter(s => s.GradeClass === i && s.Music === 1).length,
    Volunteering: filteredData.filter(s => s.GradeClass === i && s.Volunteering === 1).length,
  }));

  // Radar Chart Data
  const radarData = [
    { activity: 'Sports', value: parseFloat(sportsRate) },
    { activity: 'Music', value: parseFloat(musicRate) },
    { activity: 'Volunteering', value: parseFloat(volunteeringRate) },
  ];

  // Scatter Plot Data
  const scatterData = filteredData.map(s => ({
    studyHours: s.StudyTimeWeekly,
    gpa: s.GPA,
    activity: s.Sports === 1 ? 'Sports' : s.Music === 1 ? 'Music' : s.Volunteering === 1 ? 'Volunteering' : 'None',
  }));

  const topStudents = filteredData.sort((a, b) => b.GPA - a.GPA).slice(0, 5);

  return (
    <div className="flex min-h-screen w-full">
      <Sidebar />
      <main className="flex-1 overflow-y-auto bg-background">
        <div className="p-8 space-y-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-gradient">Activities Impact</h2>
            <p className="text-muted-foreground mt-2">Analyzing the influence of extracurricular activities on academic performance.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <MetricCard title="Sports Participation" value={`${sportsRate}%`} icon={Bike} />
            <MetricCard title="Music Participation" value={`${musicRate}%`} icon={Music} />
            <MetricCard title="Volunteering Rate" value={`${volunteeringRate}%`} icon={Users} />
            <MetricCard title="GPA (Active vs. Inactive)" value={`${avgGpaActive} / ${avgGpaInactive}`} icon={TrendingUp} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader><CardTitle>Average GPA by Activity</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={gpaByActivity}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="avgGpa" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Participation by Grade</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={participationByGrade}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="grade" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="Sports" fill="#8884d8" />
                    <Bar dataKey="Music" fill="#82ca9d" />
                    <Bar dataKey="Volunteering" fill="#ffc658" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Activity Engagement Profile</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={radarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="activity" />
                    <PolarRadiusAxis />
                    <Radar name="Participation" dataKey="value" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Study Hours vs. GPA</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ScatterChart>
                    <CartesianGrid />
                    <XAxis type="number" dataKey="studyHours" name="Study Hours" />
                    <YAxis type="number" dataKey="gpa" name="GPA" />
                    <ZAxis dataKey="activity" name="Activity" />
                    <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                    <Legend />
                    <Scatter name="Sports" data={scatterData.filter(d => d.activity === 'Sports')} fill="#8884d8" />
                    <Scatter name="Music" data={scatterData.filter(d => d.activity === 'Music')} fill="#82ca9d" />
                    <Scatter name="Volunteering" data={scatterData.filter(d => d.activity === 'Volunteering')} fill="#ffc658" />
                    <Scatter name="None" data={scatterData.filter(d => d.activity === 'None')} fill="#ccc" />
                  </ScatterChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader><CardTitle className="flex items-center"><AlertCircle className="mr-2" />Insights</CardTitle></CardHeader>
            <CardContent>
              <p>Students involved in extracurricular activities tend to have a slightly higher GPA. There is a noticeable correlation between study hours and GPA, regardless of activity participation.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Student Activity Data</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Sports</TableHead>
                    <TableHead>Music</TableHead>
                    <TableHead>Volunteering</TableHead>
                    <TableHead>GPA</TableHead>
                    <TableHead>Grade</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {topStudents.map(student => (
                    <TableRow key={student.StudentID}>
                      <TableCell>{student.Sports === 1 ? 'Yes' : 'No'}</TableCell>
                      <TableCell>{student.Music === 1 ? 'Yes' : 'No'}</TableCell>
                      <TableCell>{student.Volunteering === 1 ? 'Yes' : 'No'}</TableCell>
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

export default ActivitiesImpact;
