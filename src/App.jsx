import { AppProvider, useApp, BRANDS } from './context/AppContext';
import Layout from './components/layout/Layout';
import SoftwarePage from './pages/software/SoftwarePage';
import AcademyPage from './pages/academy/AcademyPage';
import StorePage from './pages/store/StorePage';

function AppContent() {
  const { brand } = useApp();
  return (
    <Layout>
      {brand === BRANDS.SOFTWARE ? (
        <SoftwarePage />
      ) : brand === BRANDS.STORE ? (
        <StorePage />
      ) : (
        <AcademyPage />
      )}
    </Layout>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
