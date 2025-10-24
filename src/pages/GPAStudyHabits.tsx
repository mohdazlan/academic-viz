import { useEffect, useState } from 'react';
import { TrendingUp, BookOpen, GraduationCap, Heart } from 'lucide-react';
import { Sidebar } from '@/components/dashboard/Sidebar';
import { MetricCard } from '@/components/dashboard/MetricCard';
import { StudyGPACorrelation } from '@/components/charts/StudyGPACorrelation';
import { AbsencesGPAScatter } from '@/components/charts/AbsencesGPAScatter';
import { TutoringImpactChart } from '@/components/charts/TutoringImpactChart';
import { ParentalSupportChart } from '@/components/charts/ParentalSupportChart';
import { StudentTable } from '@/components/dashboard/StudentTable';
import { useFilters } from '@/contexts/FilterContext';
import { parseCSV, StudentData } from '@/utils/csvParser';
import csvData from '@/assets/Student_performance_data_2.csv?raw';

const GPAStudyHabits = () => {
  const [students, setStudents] = useState<StudentData[]>([]);
  const [filteredData, setFilteredData] = useState<StudentData[]>([]);
  const { filters } = useFilters();

  useEffect(() => {
    const parsedData = parseCSV(csvData);
    setStudents(parsedData);
    setFilteredData(parsedData);
  }, []);

  useEffect(() => {
    let filtered = students;

    if (filters.gradeClass !== 'all') {
      filtered = filtered.filter(s => s.GradeClass === parseInt(filters.gradeClass));
    }

    if (filters.gender !== 'all') {
      filtered = filtered.filter(s => s.Gender === parseInt(filters.gender));
    }

    if (filters.parentalEducation !== 'all') {
      filtered = filtered.filter(s => s.ParentalEducation === parseInt(filters.parentalEducation));
    }

    filtered = filtered.filter(
      s => s.StudyTimeWeekly >= filters.studyTimeRange[0] && 
           s.StudyTimeWeekly <= filters.studyTimeRange[1]
    );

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
  }, [filters, students]);

  // Calculate metrics
  const avgGPA = filteredData.length > 0
    ? (filteredData.reduce((sum, s) => sum + s.GPA, 0) / filteredData.length).toFixed(2)
    : '0.00';
  
  const avgStudyHours = filteredData.length > 0
    ? (filteredData.reduce((sum, s) => sum + s.StudyTimeWeekly, 0) / filteredData.length).toFixed(1)
    : '0.0';
  
  const tutoringRate = filteredData.length > 0
    ? ((filteredData.filter(s => s.Tutoring === 1).length / filteredData.length) * 100).toFixed(1)
    : '0.0';
  
  const avgParentalSupport = filteredData.length > 0
    ? (filteredData.reduce((sum, s) => sum + s.ParentalSupport, 0) / filteredData.length).toFixed(1)
    : '0.0';

  return (
    <div className="flex min-h-screen w-full">
      <Sidebar />
      
      <main className="flex-1 overflow-y-auto bg-background">
        <div className="p-8 space-y-8">
          {/* Header */}
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-gradient">
              GPA & Study Habits Analysis
            </h2>
            <p className="text-muted-foreground mt-2">
              Exploring correlations between academic performance and behavioral factors
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Analyzing {filteredData.length} of {students.length} students
            </p>
          </div>

          {/* Metric Cards */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <MetricCard
              title="Average GPA"
              value={avgGPA}
              icon={TrendingUp}
              trend="Across filtered students"
            />
            <MetricCard
              title="Avg Study Hours"
              value={`${avgStudyHours}h`}
              icon={BookOpen}
              trend="Per week"
            />
            <MetricCard
              title="Tutoring Participation"
              value={`${tutoringRate}%`}
              icon={GraduationCap}
              trend="Of students receive tutoring"
            />
            <MetricCard
              title="Parental Support Avg"
              value={avgParentalSupport}
              icon={Heart}
              trend="Average support level (0-4)"
            />
          </div>

          {/* Charts Grid - Study Time Correlation */}
          <div className="grid gap-6">
            <StudyGPACorrelation 
              data={filteredData.map(s => ({ 
                studyTime: s.StudyTimeWeekly, 
                gpa: s.GPA 
              }))} 
            />
          </div>

          {/* Two Column Charts */}
          <div className="grid gap-6 md:grid-cols-2">
            <AbsencesGPAScatter 
              data={filteredData.map(s => ({ 
                absences: s.Absences, 
                gpa: s.GPA 
              }))} 
            />
            <TutoringImpactChart 
              data={filteredData.map(s => ({ 
                tutoring: s.Tutoring, 
                gpa: s.GPA 
              }))} 
            />
          </div>

          {/* Parental Support Chart */}
          <div className="grid gap-6">
            <ParentalSupportChart 
              data={filteredData.map(s => ({ 
                parentalSupport: s.ParentalSupport, 
                gpa: s.GPA 
              }))} 
            />
          </div>

          {/* Student Data Table */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-foreground">
              Student Data Reference
            </h3>
            <StudentTable data={filteredData} />
          </div>

          {/* Key Insights Section */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-lg bg-card border border-border/50">
              <h4 className="font-semibold text-primary mb-2">Study Time Impact</h4>
              <p className="text-sm text-muted-foreground">
                Students who study 15+ hours weekly show significantly higher GPAs on average.
              </p>
            </div>
            <div className="p-6 rounded-lg bg-card border border-border/50">
              <h4 className="font-semibold text-primary mb-2">Attendance Matters</h4>
              <p className="text-sm text-muted-foreground">
                Higher absence rates correlate strongly with lower academic performance.
              </p>
            </div>
            <div className="p-6 rounded-lg bg-card border border-border/50">
              <h4 className="font-semibold text-primary mb-2">Support Systems</h4>
              <p className="text-sm text-muted-foreground">
                Tutoring and parental support both contribute positively to student success.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default GPAStudyHabits;
