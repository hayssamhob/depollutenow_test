import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { AuthProvider } from './components/auth/auth-provider';
import { TranslationProvider } from './components/i18n/translation-provider';
import { CMSProvider } from './contexts/CMSContext';
import { HomePage } from './pages/home';
import { AuthForm } from './components/auth/auth-form';
import { OnboardingPage } from './pages/onboarding';
import { ReferralPage } from './pages/with/[username]';
import PNPPackagesPage from './pages/pnp/packages';
import { CSRCreditsPage } from './pages/about/csr-credits';
import YouTubePage from './pages/youtube';
import MeetingsPage from './pages/meetings';
import AdminDashboard from './pages/admin';
import { PaymentSuccessPage } from './pages/payment/success';
import TermsOfService from './components/legal/TermsOfService';
import DataPolicy from './components/legal/DataPolicy';
import Contact from './components/legal/Contact';
import OpportunityPage from './pages/opportunity';
import './index.css';

const root = createRoot(document.getElementById('root')!);

root.render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <TranslationProvider>
          <CMSProvider>
            <App />
          </CMSProvider>
        </TranslationProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);