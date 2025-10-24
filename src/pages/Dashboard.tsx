import { useEffect, useState } from 'react';
import { TrendingUp, BookOpen, UserX, Heart } from 'lucide-react';
import { Sidebar } from '@/components/dashboard/Sidebar';
import { MetricCard } from '@/components/dashboard/MetricCard';
import { GPALineChart } from '@/components/charts/GPALineChart';
import { GradeBarChart } from '@/components/charts/GradeBarChart';
import { GenderPieChart } from '@/components/charts/GenderPieChart';
import { ActivityStackedChart } from '@/components/charts/ActivityStackedChart';
import { AbsencesScatterChart } from '@/components/charts/AbsencesScatterChart';
import { StudentTable } from '@/components/dashboard/StudentTable';
import { useFilters } from '@/contexts/FilterContext';
import { useData } from '@/contexts/DataContext';
import { StudentData } from '@/utils/csvParser';

const Dashboard = () => {
  const { data: students, loading } = useData();
  const [filteredData, setFilteredData] = useState<StudentData[]>([]);
  const { filters } = useFilters();

  useEffect(() => {
    if (!loading) {
      setFilteredData(students);
    }
  }, [loading, students]);

  useEffect(() => {
    if (!loading) {
      let filtered = students;

      // Apply grade class filter
      if (filters.gradeClass !== 'all') {
        filtered = filtered.filter(s => s.GradeClass === parseInt(filters.gradeClass));
      }

      // Apply gender filter
      if (filters.gender !== 'all') {
        filtered = filtered.filter(s => s.Gender === parseInt(filters.gender));
      }

      // Apply parental education filter
      if (filters.parentalEducation !== 'all') {
        filtered = filtered.filter(s => s.ParentalEducation === parseInt(filters.parentalEducation));
      }

      // Apply study time range filter
      filtered = filtered.filter(
        s => s.StudyTimeWeekly >= filters.studyTimeRange[0] &&
             s.StudyTimeWeekly <= filters.studyTimeRange[1]
      );

      // Apply activity filters
      if (filters.tutoring) {
        filtered = filtered.filter(s => s.Tutoring === 1);
      }
      if (filters.sports) {
        filtered = filtered.filter(s => s.Sports === 1);
      }
      if (filters.music) {
        filtered = filtered.filter(s => s.Music === 1);
      }
      if (filters.volunteering) {
        filtered = filtered.filter(s => s.Volunteering === 1);
      }

      setFilteredData(filtered);
    }
  }, [filters, students, loading]);

  // Calculate metrics
  const avgGPA = filteredData.length > 0
    ? (filteredData.reduce((sum, s) => sum + s.GPA, 0) / filteredData.length).toFixed(2)
    : '0.00';

  const avgStudyHours = filteredData.length > 0
    ? (filteredData.reduce((sum, s) => sum + s.StudyTimeWeekly, 0) / filteredData.length).toFixed(1)
    : '0.0';

  const avgAbsences = filteredData.length > 0
    ? (filteredData.reduce((sum, s) => sum + s.Absences, 0) / filteredData.length).toFixed(1)
    : '0.0';

  const avgParentalSupport = filteredData.length > 0
    ? (filteredData.reduce((sum, s) => sum + s.ParentalSupport, 0) / filteredData.length).toFixed(1)
    : '0.0';

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex min-h-screen w-full">
      <Sidebar />

      <main className="flex-1 overflow-y-auto bg-background">
        <div className="p-8 space-y-8">
          {/* Header */}
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-gradient">
              Student Performance Overview
            </h2>
            <p className="text-muted-foreground mt-2">
              Analyzing {filteredData.length} of {students.length} students
            </p>
          </div>

          {/* Metric Cards */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <MetricCard
              title="Average GPA"
              value={avgGPA}
              icon={TrendingUp}
              trend="Across all students"
            />
            <MetricCard
              title="Avg Study Hours"
              value={`${avgStudyHours}h`}
              icon={BookOpen}
              trend="Per week"
            />
            <MetricCard
              title="Avg Absences"
              value={avgAbsences}
              icon={UserX}
              trend="Per student"
            />
            <MetricCard
              title="Parental Support"
              value={avgParentalSupport}
              icon={Heart}
              trend="Average level"
            />
          </div>

          {/* Charts Grid */}
          <div className="grid gap-6 md:grid-cols-2">
            <GPALineChart
              data={filteredData.map(s => ({
                studyTime: s.StudyTimeWeekly,
                gpa: s.GPA
              }))}
            />
            <GradeBarChart
              data={filteredData.map(s => ({
                gradeClass: s.GradeClass,
                gpa: s.GPA
              }))}
            />
            <GenderPieChart
              data={filteredData.map(s => ({ gender: s.Gender }))}
            />
            <ActivityStackedChart
              data={filteredData.map(s => ({
                gradeClass: s.GradeClass,
                sports: s.Sports,
                music: s.Music,
                volunteering: s.Volunteering
              }))}
            />
          </div>

          {/* Full Width Charts */}
          <div className="grid gap-6">
            <AbsencesScatterChart
              data={filteredData.map(s => ({
                absences: s.Absences,
                gpa: s.GPA
              }))}
            />
          </div>

          {/* Student Table */}
          <StudentTable data={filteredData} />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
