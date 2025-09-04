import React, { useState } from 'react';
import SplashScreen from './components/screens/SplashScreen';
import Navigation from './components/Navigation';
import HomeScreen from './components/screens/HomeScreen';
import RegisterScreen from './components/screens/RegisterScreen';
import LoginScreen from './components/screens/LoginScreen';
import CatalogScreen from './components/screens/CatalogScreen';
import CourseDetailScreen from './components/screens/CourseDetailScreen';
import DashboardScreen from './components/screens/DashboardScreen';
import StudentDashboardScreen from './components/screens/StudentDashboardScreen';
import BookingScreen from './components/screens/BookingScreen';
import TeacherDashboardScreen from './components/screens/TeacherDashboardScreen';
import CreateCourseScreen from './components/screens/CreateCourseScreen';
import PricingManagementScreen from './components/screens/PricingManagementScreen';
import ScheduleManagementScreen from './components/screens/ScheduleManagementScreen';
import VirtualClassroomScreen from './components/screens/VirtualClassroomScreen';
import ExerciseCorrectionScreen from './components/screens/ExerciseCorrectionScreen';
import MessagingScreen from './components/screens/MessagingScreen';
import AdminDashboardScreen from './components/screens/admin/AdminDashboardScreen';
import UserManagementScreen from './components/screens/admin/UserManagementScreen';
import ContentModerationScreen from './components/screens/admin/ContentModerationScreen';
import FinancialManagementScreen from './components/screens/admin/FinancialManagementScreen';
import SupportTicketsScreen from './components/screens/admin/SupportTicketsScreen';
import GlobalNotificationsScreen from './components/screens/admin/GlobalNotificationsScreen';
import AdminNavigation from './components/AdminNavigation';
import TeacherNavigation from './components/TeacherNavigation';
import { Course } from './types';

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentScreen, setCurrentScreen] = useState('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [userRole, setUserRole] = useState<'student' | 'teacher'>('student');
  const [isAdmin, setIsAdmin] = useState(false);

  const handleScreenChange = (screen: string) => {
    setCurrentScreen(screen);
    if (screen === 'admin-dashboard') {
      setIsAdmin(true);
    } else if (screen === 'home' && isAdmin) {
      setIsAdmin(false);
    }
  };

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
    handleScreenChange(userRole === 'teacher' ? 'teacher-dashboard' : 'dashboard');
  };

  const handleCourseSelect = (course: Course) => {
    setSelectedCourse(course);
    setCurrentScreen('course-detail');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return (
          <HomeScreen
            onScreenChange={handleScreenChange}
            onAuthAction={(action) => handleScreenChange(action)}
            onRoleSelect={setUserRole}
            isAuthenticated={isAuthenticated}
          />
        );
      
      case 'register':
        return (
          <RegisterScreen
            onBack={() => handleScreenChange('home')}
            onSuccess={handleAuthSuccess}
          />
        );
      
      case 'login':
        return (
          <LoginScreen
            onBack={() => handleScreenChange('home')}
            onRegister={() => handleScreenChange('register')}
            onSuccess={handleAuthSuccess}
          />
        );
      
      case 'catalog':
        return (
          <CatalogScreen
            onBack={() => handleScreenChange(isAuthenticated ? 'dashboard' : 'home')}
            onCourseSelect={handleCourseSelect}
          />
        );
      
      case 'course-detail':
        return selectedCourse ? (
          <CourseDetailScreen
            course={selectedCourse}
            onBack={() => handleScreenChange('catalog')}
          />
        ) : null;
      
      case 'dashboard':
        return (
          <StudentDashboardScreen
            onBack={() => handleScreenChange('home')}
            onScreenChange={handleScreenChange}
          />
        );
      
      case 'profile':
        return (
          <DashboardScreen
            onBack={() => handleScreenChange('dashboard')}
          />
        );
      
      case 'booking':
        return (
          <BookingScreen
            onBack={() => handleScreenChange('dashboard')}
          />
        );
      
      // Teacher Screens
      case 'teacher-dashboard':
        return (
          <TeacherDashboardScreen
            onBack={() => handleScreenChange('home')}
            onScreenChange={handleScreenChange}
          />
        );
      
      case 'create-course':
        return (
          <CreateCourseScreen
            onBack={() => handleScreenChange('teacher-dashboard')}
          />
        );
      
      case 'pricing':
        return (
          <PricingManagementScreen
            onBack={() => handleScreenChange('teacher-dashboard')}
          />
        );
      
      case 'schedule':
        return (
          <ScheduleManagementScreen
            onBack={() => handleScreenChange('teacher-dashboard')}
          />
        );
      
      case 'virtual-classroom':
        return (
          <VirtualClassroomScreen
            onBack={() => handleScreenChange('teacher-dashboard')}
          />
        );
      
      case 'corrections':
        return (
          <ExerciseCorrectionScreen
            onBack={() => handleScreenChange('teacher-dashboard')}
          />
        );
      
      case 'messaging':
        return (
          <MessagingScreen
            onBack={() => handleScreenChange('teacher-dashboard')}
          />
        );
      
      // Admin Screens
      case 'admin-dashboard':
        return (
          <AdminDashboardScreen
            onBack={() => handleScreenChange('home')}
            onScreenChange={handleScreenChange}
          />
        );
      
      case 'user-management':
        return (
          <UserManagementScreen
            onBack={() => handleScreenChange('admin-dashboard')}
          />
        );
      
      case 'content-moderation':
        return (
          <ContentModerationScreen
            onBack={() => handleScreenChange('admin-dashboard')}
          />
        );
      
      case 'financial-management':
        return (
          <FinancialManagementScreen
            onBack={() => handleScreenChange('admin-dashboard')}
          />
        );
      
      case 'support-tickets':
        return (
          <SupportTicketsScreen
            onBack={() => handleScreenChange('admin-dashboard')}
          />
        );
      
      case 'global-notifications':
        return (
          <GlobalNotificationsScreen
            onBack={() => handleScreenChange('admin-dashboard')}
          />
        );
      
      default:
        return (
          <HomeScreen
            onScreenChange={handleScreenChange}
            onAuthAction={(action) => handleScreenChange(action)}
            onRoleSelect={setUserRole}
            isAuthenticated={isAuthenticated}
          />
        );
    }
  };

  const showNavigation = isAuthenticated && !isAdmin && !['home', 'register', 'login', 'course-detail', 'virtual-classroom'].includes(currentScreen);
  const isTeacherMode = userRole === 'teacher' && isAuthenticated;
  const showAdminNavigation = isAdmin && !['home', 'admin-dashboard'].includes(currentScreen);

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {renderScreen()}
      {showNavigation && !isTeacherMode && (
        <Navigation currentScreen={currentScreen} onScreenChange={handleScreenChange} />
      )}
      {showNavigation && isTeacherMode && (
        <TeacherNavigation currentScreen={currentScreen} onScreenChange={handleScreenChange} />
      )}
      {showAdminNavigation && (
        <AdminNavigation currentScreen={currentScreen} onScreenChange={handleScreenChange} />
      )}
    </div>
  );
}

export default App;