import { useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { About } from './pages/About';
import { BookAppointment } from './pages/BookAppointment';
import { Contact } from './pages/Contact';
import { Dentist } from './pages/Dentist';
import { GalleryPage } from './pages/GalleryPage';
import { Home } from './pages/Home';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { Reviews } from './pages/Reviews';
import { TreatmentDetails } from './pages/TreatmentDetails';
import { Treatments } from './pages/Treatments';
import { RouterProvider, useRouter } from './utils/router';

function AppShell() {
  const { path } = useRouter();
  const [selectedTreatment, setSelectedTreatment] = useState<string>('');

  const renderPage = () => {
    if (path === '/' || path === '/home') {
      return (
        <Home
          onSelectTreatment={setSelectedTreatment}
          selectedTreatment={selectedTreatment}
        />
      );
    }
    if (path === '/about') {
      return <About />;
    }
    if (path === '/dentist') {
      return <Dentist />;
    }
    if (path === '/treatments') {
      return <Treatments onSelectTreatment={setSelectedTreatment} />;
    }
    if (path.startsWith('/treatments/')) {
      const slug = path.replace('/treatments/', '');
      return (
        <TreatmentDetails slug={slug} onSelectTreatment={setSelectedTreatment} />
      );
    }
    if (path === '/reviews') {
      return <Reviews />;
    }
    if (path === '/gallery') {
      return <GalleryPage />;
    }
    if (path === '/contact') {
      return <Contact selectedTreatment={selectedTreatment} />;
    }
    if (path === '/book-appointment') {
      return <BookAppointment selectedTreatment={selectedTreatment} />;
    }
    if (path === '/privacy-policy') {
      return <PrivacyPolicy />;
    }

    return (
      <Home
        onSelectTreatment={setSelectedTreatment}
        selectedTreatment={selectedTreatment}
      />
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#161D1C]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#163C3B] focus:text-white focus:rounded-lg text-sm font-medium"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
