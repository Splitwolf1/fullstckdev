import Navbar from '@/components/shared/Navbar';
import Sidebar from '@/components/shared/Sidebar';
import ChatWidget from '@/components/shared/ChatWidget';

export default function DistributorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar userRole="distributor" userName="FastTrack Logistics" notificationCount={8} />
      <Sidebar userRole="distributor" />
      <main className="pl-64 pt-16">
        {children}
      </main>
      <ChatWidget />
    </div>
  );
}
