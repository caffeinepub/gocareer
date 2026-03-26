import type { ReactNode } from "react";
import { type AppPage, useAppContext } from "../../context/AppContext";
import { useInternetIdentity } from "../../hooks/useInternetIdentity";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const { profile, currentPage, setCurrentPage } = useAppContext();
  const { clear } = useInternetIdentity();
  const userName = profile?.name || "User";

  const handleNavigate = (page: AppPage) => {
    setCurrentPage(page);
  };

  const handleSignOut = () => {
    clear();
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onSignOut={handleSignOut}
        userName={userName}
      />
      <Header
        userName={userName}
        onNavigate={handleNavigate}
        onSignOut={handleSignOut}
      />
      <main className="ml-64 pt-16 min-h-screen">
        <div className="p-6 animate-fade-in">{children}</div>
      </main>
    </div>
  );
}
