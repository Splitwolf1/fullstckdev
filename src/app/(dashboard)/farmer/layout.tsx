import Navbar from '@/components/shared/Navbar';
import Sidebar from '@/components/shared/Sidebar';
import ChatWidget from '@/components/shared/ChatWidget';

export default function FarmerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar userRole="farmer" userName="Green Valley Farm" notificationCount={5} />
      <Sidebar userRole="farmer" />
      <main className="pl-64 pt-16">
        {children}
      </main>
      <ChatWidget />
    </div>
  );
}
