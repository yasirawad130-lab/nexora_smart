/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { NavigationProvider } from './NavigationContext';
import MainLayout from './components/MainLayout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import { useNavigation } from './NavigationContext';

function AppContent() {
  const { currentPage } = useNavigation();

  return (
    <MainLayout>
      {currentPage === 'home' ? <HomePage /> : <AboutPage />}
    </MainLayout>
  );
}

export default function App() {
  return (
    <NavigationProvider>
      <AppContent />
    </NavigationProvider>
  );
}
