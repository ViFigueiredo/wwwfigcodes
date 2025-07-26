"use client";

import React, { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, Users, DollarSign, LogOut, User } from 'lucide-react'; // Import User icon
import { Button } from '@/components/ui/button';
import { useSession } from '@/components/SessionContextProvider';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';

interface AdminLayoutProps {
  children: React.ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const { session, supabase } = useSession();
  const navigate = useNavigate();
  const location = useLocation();
  const isMobile = useIsMobile();

  useEffect(() => {
    const checkAdminRole = async () => {
      if (!session) {
        navigate('/login/admin'); // Redirect to admin login if not authenticated
        return;
      }

      const { data: profile, error } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', session.user.id)
        .single();

      if (error || profile?.role !== 'admin') {
        console.error('Access Denied: User is not an admin or profile not found.', error);
        await supabase.auth.signOut(); // Log out non-admin trying to access admin routes
        navigate('/'); // Redirect to home or a forbidden page
      }
    };

    checkAdminRole();
  }, [session, navigate, supabase]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login/admin'); // Changed this line to redirect to admin login
  };

  const navItems = [
    { name: 'Dashboard', icon: Home, path: '/admin/dashboard' },
    { name: 'Clientes', icon: Users, path: '/admin/clients' },
    { name: 'Usuários', icon: User, path: '/admin/users' }, // New navigation item
    { name: 'Cobranças', icon: DollarSign, path: '/admin/billing' },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-sidebar text-sidebar-foreground border-r border-sidebar-border p-4">
      <div className="flex items-center justify-center h-16 border-b border-sidebar-border mb-6">
        <h2 className="text-2xl font-bold text-sidebar-primary-foreground">Admin Panel</h2>
      </div>
      <nav className="flex-grow space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={cn(
              "flex items-center p-3 rounded-md text-lg font-medium transition-colors duration-200",
              location.pathname === item.path
                ? "bg-sidebar-primary text-sidebar-primary-foreground"
                : "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            )}
          >
            <item.icon className="h-5 w-5 mr-3" />
            {item.name}
          </Link>
        ))}
      </nav>
      <div className="mt-auto pt-4 border-t border-sidebar-border">
        <Button
          onClick={handleLogout}
          className="w-full flex items-center justify-center bg-destructive hover:bg-destructive-foreground text-destructive-foreground hover:text-destructive py-3 rounded-md transition-colors duration-300"
        >
          <LogOut className="h-5 w-5 mr-2" />
          Sair
        </Button>
      </div>
    </div>
  );

  if (!session) {
    return null; // Or a loading spinner, as SessionContextProvider already handles loading state
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      {isMobile ? (
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="fixed top-4 left-4 z-50">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-64">
            <SidebarContent />
          </SheetContent>
        </Sheet>
      ) : (
        <aside className="w-64 flex-shrink-0">
          <SidebarContent />
        </aside>
      )}
      <main className="flex-grow p-8">
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;