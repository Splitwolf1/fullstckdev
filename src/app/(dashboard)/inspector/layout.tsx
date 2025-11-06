import Navbar from '@/components/shared/Navbar';
import Sidebar from '@/components/shared/Sidebar';
import ChatWidget from '@/components/shared/ChatWidget';

export default function InspectorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar userRole="inspector" userName="Health Inspector Sarah" notificationCount={6} />
      <Sidebar userRole="inspector" />
      <main className="pl-64 pt-16">
        {children}
      </main>
      <ChatWidget />
    </div>
  );
}
