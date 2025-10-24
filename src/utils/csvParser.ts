export interface StudentData {
  StudentID: number;
  Age: number;
  Gender: number;
  Ethnicity: number;
  ParentalEducation: number;
  StudyTimeWeekly: number;
  Absences: number;
  Tutoring: number;
  ParentalSupport: number;
  Extracurricular: number;
  Sports: number;
  Music: number;
  Volunteering: number;
  GPA: number;
  GradeClass: number;
}

export const parseCSV = (csvText: string): StudentData[] => {
  const lines = csvText.trim().split('\n');
  const headers = lines[0].split(',');
  
  return lines.slice(1).map(line => {
    const values = line.split(',');
    const student: any = {};
    
    headers.forEach((header, index) => {
      const value = values[index];
      student[header] = header === 'StudentID' ? parseInt(value) : parseFloat(value);
    });
    
    return student as StudentData;
  });
};

export const getGradeClassName = (grade: number): string => {
  const gradeMap: { [key: number]: string } = {
    0: 'A',
    1: 'B',
    2: 'C',
    3: 'D',
    4: 'F'
  };
  return gradeMap[grade] || 'Unknown';
};

export const getParentalEducationLabel = (level: number): string => {
  const labels = ['None', 'High School', 'Some College', 'Bachelor\'s', 'Higher'];
  return labels[level] || 'Unknown';
};
