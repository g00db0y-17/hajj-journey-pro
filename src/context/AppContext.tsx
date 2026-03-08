import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { HajjPackage, Application, SiteSettings, defaultPackages, defaultSettings } from '@/data/types';

interface AppContextType {
  packages: HajjPackage[];
  applications: Application[];
  settings: SiteSettings;
  isAdmin: boolean;
  addPackage: (pkg: Omit<HajjPackage, 'id'>) => void;
  updatePackage: (id: string, pkg: Partial<HajjPackage>) => void;
  deletePackage: (id: string) => void;
  addApplication: (app: Omit<Application, 'id' | 'status' | 'createdAt'>) => void;
  updateApplicationStatus: (id: string, status: Application['status']) => void;
  updateSettings: (settings: Partial<SiteSettings>) => void;
  login: (password: string) => boolean;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [packages, setPackages] = useState<HajjPackage[]>(defaultPackages);
  const [applications, setApplications] = useState<Application[]>([]);
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings);
  const [isAdmin, setIsAdmin] = useState(false);

  const addPackage = useCallback((pkg: Omit<HajjPackage, 'id'>) => {
    setPackages(prev => [...prev, { ...pkg, id: Date.now().toString() }]);
  }, []);

  const updatePackage = useCallback((id: string, pkg: Partial<HajjPackage>) => {
    setPackages(prev => prev.map(p => p.id === id ? { ...p, ...pkg } : p));
  }, []);

  const deletePackage = useCallback((id: string) => {
    setPackages(prev => prev.filter(p => p.id !== id));
  }, []);

  const addApplication = useCallback((app: Omit<Application, 'id' | 'status' | 'createdAt'>) => {
    setApplications(prev => [...prev, {
      ...app,
      id: Date.now().toString(),
      status: 'pending',
      createdAt: new Date().toISOString(),
    }]);
  }, []);

  const updateApplicationStatus = useCallback((id: string, status: Application['status']) => {
    setApplications(prev => prev.map(a => a.id === id ? { ...a, status } : a));
  }, []);

  const updateSettingsHandler = useCallback((newSettings: Partial<SiteSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  }, []);

  const login = useCallback((password: string) => {
    if (password === 'admin123') {
      setIsAdmin(true);
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => setIsAdmin(false), []);

  return (
    <AppContext.Provider value={{
      packages, applications, settings, isAdmin,
      addPackage, updatePackage, deletePackage,
      addApplication, updateApplicationStatus,
      updateSettings: updateSettingsHandler,
      login, logout,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
