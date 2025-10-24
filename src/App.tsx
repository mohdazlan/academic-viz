import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { DataProvider } from "./contexts/DataContext";
import { FilterProvider } from "./contexts/FilterContext";
import Dashboard from "./pages/Dashboard";
import GPAStudyHabits from "./pages/GPAStudyHabits";
import AttendanceSupport from "./pages/AttendanceSupport";
import ActivitiesImpact from "./pages/ActivitiesImpact";
import NotFound from "./pages/NotFound";
import { AnimatePresence } from "framer-motion";
import PageTransition from "./components/PageTransition";

const queryClient = new QueryClient();

const PageRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Dashboard /></PageTransition>} />
        <Route path="/gpa-study-habits" element={<PageTransition><GPAStudyHabits /></PageTransition>} />
        <Route path="/attendance-support" element={<PageTransition><AttendanceSupport /></PageTransition>} />
        <Route path="/activities-impact" element={<PageTransition><ActivitiesImpact /></PageTransition>} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <DataProvider>
        <FilterProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <PageRoutes />
          </BrowserRouter>
        </FilterProvider>
      </DataProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
