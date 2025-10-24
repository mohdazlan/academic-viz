import { GraduationCap, Home, TrendingUp, Users, Activity } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { useFilters } from '@/contexts/FilterContext';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import profileImage from '@/assets/profile.png';
import { useData } from '@/contexts/DataContext';
import { exportToCSV, exportToPDF } from '@/utils/exporter';
import { UploadCSVModal } from './UploadCSVModal';

export const Sidebar = () => {
  const { filters, setFilters, resetFilters } = useFilters();
  const { data } = useData();
  const location = useLocation();

  const handleExportCSV = () => {
    if (data.length > 0) {
      exportToCSV(data, 'student_data.csv');
    }
  };

  const handleExportPDF = () => {
    if (data.length > 0) {
      exportToPDF(data, 'student_data.pdf');
    }
  };

  return (
    <aside className="w-80 bg-card border-r border-border/50 flex flex-col h-screen overflow-y-auto">
      {/* Logo & Title */}
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <GraduationCap className="h-6 w-6 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-gradient">StudentPulse</h1>
        </div>
        <p className="text-sm text-muted-foreground mt-2">Analytics Dashboard</p>
        <div className="mt-4 pt-4 border-t border-border/30 flex items-center gap-3">
          <Avatar className="h-12 w-12">
            <AvatarImage src={profileImage} alt="Mohd Azlan Ab Aziz" />
            <AvatarFallback>MA</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">Mohd Azlan Ab Aziz</p>
            <p className="text-xs text-muted-foreground mt-1">Politeknik Mukah</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-1">
        <Link to="/">
          <Button 
            variant={location.pathname === '/' ? 'secondary' : 'ghost'} 
            className="w-full justify-start gap-2"
          >
            <Home className="h-4 w-4" />
            Overview
          </Button>
        </Link>
        <Link to="/gpa-study-habits">
          <Button 
            variant={location.pathname === '/gpa-study-habits' ? 'secondary' : 'ghost'} 
            className="w-full justify-start gap-2"
          >
            <TrendingUp className="h-4 w-4" />
            GPA & Study Habits
          </Button>
        </Link>
        <Link to="/attendance-support">
          <Button 
            variant={location.pathname === '/attendance-support' ? 'secondary' : 'ghost'} 
            className="w-full justify-start gap-2"
          >
            <Users className="h-4 w-4" />
            Attendance & Support
          </Button>
        </Link>
        <Link to="/activities-impact">
          <Button 
            variant={location.pathname === '/activities-impact' ? 'secondary' : 'ghost'} 
            className="w-full justify-start gap-2"
          >
            <Activity className="h-4 w-4" />
            Activities Impact
          </Button>
        </Link>
      </nav>

      <Separator className="my-2" />

      {/* Filters Section */}
      <div className="flex-1 p-4 space-y-6">
        <div>
          <h3 className="text-sm font-semibold mb-4 text-foreground">Filters</h3>

          {/* Grade Class */}
          <div className="space-y-2 mb-4">
            <Label className="text-sm">Grade Class</Label>
            <Select
              value={filters.gradeClass}
              onValueChange={(value) => setFilters({ ...filters, gradeClass: value })}
            >
              <SelectTrigger className="bg-background">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover z-50">
                <SelectItem value="all">All Grades</SelectItem>
                <SelectItem value="0">Grade A</SelectItem>
                <SelectItem value="1">Grade B</SelectItem>
                <SelectItem value="2">Grade C</SelectItem>
                <SelectItem value="3">Grade D</SelectItem>
                <SelectItem value="4">Grade F</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Gender */}
          <div className="space-y-2 mb-4">
            <Label className="text-sm">Gender</Label>
            <RadioGroup
              value={filters.gender}
              onValueChange={(value) => setFilters({ ...filters, gender: value })}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="all" id="all" />
                <Label htmlFor="all" className="font-normal cursor-pointer">All</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="0" id="female" />
                <Label htmlFor="female" className="font-normal cursor-pointer">Female</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="1" id="male" />
                <Label htmlFor="male" className="font-normal cursor-pointer">Male</Label>
              </div>
            </RadioGroup>
          </div>

          {/* Parental Education */}
          <div className="space-y-2 mb-4">
            <Label className="text-sm">Parental Education</Label>
            <Select
              value={filters.parentalEducation}
              onValueChange={(value) => setFilters({ ...filters, parentalEducation: value })}
            >
              <SelectTrigger className="bg-background">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover z-50">
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="0">None</SelectItem>
                <SelectItem value="1">High School</SelectItem>
                <SelectItem value="2">Some College</SelectItem>
                <SelectItem value="3">Bachelor's</SelectItem>
                <SelectItem value="4">Higher</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Study Time Range */}
          <div className="space-y-3 mb-4">
            <Label className="text-sm">
              Study Time Weekly: {filters.studyTimeRange[0]}h - {filters.studyTimeRange[1]}h
            </Label>
            <Slider
              value={filters.studyTimeRange}
              onValueChange={(value) => setFilters({ ...filters, studyTimeRange: value as [number, number] })}
              min={0}
              max={30}
              step={1}
              className="w-full"
            />
          </div>

          {/* Activities */}
          <div className="space-y-3 mb-4">
            <Label className="text-sm">Activities</Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="tutoring"
                  checked={filters.tutoring}
                  onCheckedChange={(checked) => 
                    setFilters({ ...filters, tutoring: checked as boolean })
                  }
                />
                <Label htmlFor="tutoring" className="font-normal cursor-pointer">Tutoring</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="sports"
                  checked={filters.sports}
                  onCheckedChange={(checked) => 
                    setFilters({ ...filters, sports: checked as boolean })
                  }
                />
                <Label htmlFor="sports" className="font-normal cursor-pointer">Sports</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="music"
                  checked={filters.music}
                  onCheckedChange={(checked) => 
                    setFilters({ ...filters, music: checked as boolean })
                  }
                />
                <Label htmlFor="music" className="font-normal cursor-pointer">Music</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="volunteering"
                  checked={filters.volunteering}
                  onCheckedChange={(checked) => 
                    setFilters({ ...filters, volunteering: checked as boolean })
                  }
                />
                <Label htmlFor="volunteering" className="font-normal cursor-pointer">Volunteering</Label>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2">
            <Button className="w-full" variant="default">
              Apply Filters
            </Button>
            <Button className="w-full" variant="outline" onClick={resetFilters}>
              Reset Filters
            </Button>
          </div>
        </div>
      </div>

      {/* Import/Export Section */}
      <div className="p-4 border-t border-border/50">
        <Label className="text-sm mb-2 block">Import/Export Data</Label>
        <div className="space-y-2">
          <UploadCSVModal />
          <Button variant="outline" size="sm" className="w-full" onClick={handleExportCSV}>
            Download CSV
          </Button>
          <Button variant="outline" size="sm" className="w-full" onClick={handleExportPDF}>
            Download PDF
          </Button>
        </div>
      </div>
    </aside>
  );
};
