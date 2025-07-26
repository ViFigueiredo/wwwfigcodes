"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Session, SupabaseClient } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { useLocation, useNavigate } from 'react-router-dom';

interface SessionContextType {
  session: Session | null;
  supabase: SupabaseClient;
}

const SessionContext = createContext<SessionContextType | undefined>(undefined);

export const SessionContextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation(); // Use useLocation to check current path

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, currentSession) => {
      setSession(currentSession);
      setLoading(false);

      if (_event === 'SIGNED_IN' && currentSession) {
        // Fetch user role after successful sign-in
        const { data: profile, error } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', currentSession.user.id)
          .single();

        if (error) {
          console.error('Error fetching profile:', error);
          // Handle error, maybe redirect to a generic error page or logout
          await supabase.auth.signOut();
          navigate('/login'); // Redirect to generic login on profile fetch error
          return;
        }

        if (profile?.role === 'admin') {
          navigate('/admin/dashboard'); // Redirect admin to admin dashboard
        } else {
          navigate('/'); // Redirect regular users to the main page
        }
      } else if (_event === 'SIGNED_OUT') {
        // Only redirect to /login if not already on /login or /login/admin
        if (location.pathname !== '/login' && location.pathname !== '/login/admin') {
          navigate('/login');
        }
      }
    });

    // Initial session check
    supabase.auth.getSession().then(async ({ data: { session: initialSession } }) => {
      setSession(initialSession);
      setLoading(false);

      // If on an admin route and not authenticated, redirect to admin login.
      if (!initialSession && location.pathname.startsWith('/admin')) {
        navigate('/login/admin');
      }
      // If on /login or /login/admin and already authenticated, redirect based on role
      if (initialSession && (location.pathname === '/login' || location.pathname === '/login/admin')) {
        const { data: profile, error } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', initialSession.user.id)
          .single();

        if (error) {
          console.error('Error fetching profile on initial load:', error);
          await supabase.auth.signOut();
          navigate('/login');
          return;
        }

        if (profile?.role === 'admin') {
          navigate('/admin/dashboard');
        } else {
          navigate('/');
        }
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate, location]); // Added location to dependency array

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-xl text-gray-600">Carregando...</p>
      </div>
    );
  }

  return (
    <SessionContext.Provider value={{ session, supabase }}>
      {children}
    </SessionContext.Provider>
  );
};

export const useSession = () => {
  const context = useContext(SessionContext);
  if (context === undefined) {
    throw new Error('useSession must be used within a SessionContextProvider');
  }
  return context;
};