import { createContext, useContext, useState, ReactNode } from 'react';

type Page = 'home' | 'about';

interface NavigationContextType {
  currentPage: Page;
  setPage: (page: Page) => void;
}

export const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export const NavigationProvider = ({ children }: { children: ReactNode }) => {
  const [currentPage, setPage] = useState<Page>('home');
  return (
    <NavigationContext.Provider value={{ currentPage, setPage }}>
      {children}
    </NavigationContext.Provider>
  );
};

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) throw new Error('useNavigation must be used within NavigationProvider');
  return context;
};
