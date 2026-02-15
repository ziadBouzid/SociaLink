import { useState } from "react";
import DashboardNavbar from "../../components/layout/DashboardNavbar";
import DashboardSidebar from "../../components/layout/DashboardSidebar";
import NotificationSidebar from "../../components/common/NotificationSidebar";
import NotificationListener from "../../components/common/NotificationListener";

export default function DashboardLayout({ children }) {
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      <NotificationListener />

      {/* Fixed Sidebar */}
      <DashboardSidebar />

      {/* Main Content Wrapper (pushed by sidebar width) */}
      <div className="ml-72 min-h-screen flex flex-col transition-all duration-300">

        {/* Top Navbar */}
        <DashboardNavbar onOpenNotifications={() => setIsNotificationOpen(true)} />

        {/* Content */}
        <main className="flex-1 p-8">
          {children}
        </main>

      </div>

      {/* Notification Sidebar Overlay */}
      <NotificationSidebar
        isOpen={isNotificationOpen}
        onClose={() => setIsNotificationOpen(false)}
      />

    </div>
  );
}
