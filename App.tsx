
import React, { useState } from 'react';
import type { Issue } from './types';
import { Page } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import { 
    LoginPage, 
    HomePage, 
    IssueReporterPage, 
    SchemesHubPage, 
    EShikshaPage, 
    DiscussionBoardPage, 
    SupportDashboardPage, 
    InteractiveMapPage, 
    LeaderboardPage, 
    NoticeboardPage 
} from './components/pages';
import { MOCK_ISSUES } from './constants';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState<Page>(Page.HOME);
  const [issues, setIssues] = useState<Issue[]>(MOCK_ISSUES);

  const handleLogin = () => {
      setIsLoggedIn(true);
      setActivePage(Page.HOME);
  };

  const handleLogout = () => {
      setIsLoggedIn(false);
      setActivePage(Page.HOME); // Reset to home page on logout
  };

  const renderPage = () => {
    switch (activePage) {
      case Page.HOME:
        return <HomePage onNavigate={(pageName: Page) => setActivePage(pageName)} />;
      case Page.REPORT_ISSUE:
        return <IssueReporterPage issues={issues} setIssues={setIssues} />;
      case Page.SCHEMES:
        return <SchemesHubPage />;
      case Page.E_SHIKSHA:
        return <EShikshaPage />;
      case Page.DISCUSSION:
        return <DiscussionBoardPage />;
      case Page.SUPPORT_DASHBOARD:
        return <SupportDashboardPage issues={issues} setIssues={setIssues} />;
      case Page.MAP:
        return <InteractiveMapPage issues={issues} />;
      case Page.LEADERBOARD:
        return <LeaderboardPage />;
      case Page.NOTICEBOARD:
        return <NoticeboardPage />;
      default:
        return <HomePage onNavigate={(pageName: Page) => setActivePage(pageName)} />;
    }
  };

  if (!isLoggedIn) {
      return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="flex flex-col min-h-screen bg-brand-offwhite font-sans">
      <Header activePage={activePage} setActivePage={setActivePage} onLogout={handleLogout} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
