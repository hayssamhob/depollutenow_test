import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { Navbar } from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';
import { Hero } from '@/components/home/hero';
import { AuthForm } from '@/components/auth/auth-form';
import { TranslationProvider } from '@/components/i18n/translation-provider';
import { AuthProvider } from '@/components/auth/auth-provider';
import { Toaster } from 'sonner';
import { OnboardingPage } from '@/pages/onboarding';
import { CSRCreditsPage } from '@/pages/about/csr-credits';
import { PaymentSuccessPage } from '@/pages/payment/success';
import { ReferralPage } from '@/pages/with/[username]';
import { VoiceFlowChat } from '@/components/voiceflow/chat-widget';
import { BonusSidebar } from '@/components/layout/bonus-sidebar';
import DataPolicy from '@/components/legal/DataPolicy';
import TermsOfService from '@/components/legal/TermsOfService';
import Contact from '@/components/legal/Contact';
import OpportunityPage from './pages/opportunity';
import PNPPackagesPage from './pages/pnp/packages';
import YouTubePage from '@/pages/youtube';
import { HomePage } from '@/pages/home';
import MeetingsPage from '@/pages/meetings';
import { BonusBanner } from '@/components/shared/bonus-banner';

export default function App() {
  return (
    <TranslationProvider>
      <Router>
        <AuthProvider>
          <div className="min-h-screen bg-gray-100 flex flex-col">
            {/* Banner */}
            <BonusBanner />
            <Navbar />
            <BonusSidebar />
            <main className="flex-grow">
              <div className="mx-auto">
                <Routes>
                  {/* Public Pages */}
                  <Route path="/" element={<HomePage />} />
                  <Route path="/auth" element={
                    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-4 py-12 bg-white">
                      <AuthForm />
                    </div>
                  } />
                  
                  {/* Main Features */}
                  <Route path="/onboarding" element={<OnboardingPage />} />
                  <Route path="/with/:username" element={<ReferralPage />} />
                  <Route path="/pnp/packages" element={<PNPPackagesPage />} />
                  <Route path="/about/csr-credits" element={<CSRCreditsPage />} />
                  <Route path="/investment/packages" element={<Navigate to="/pnp/packages" replace />} />
                  <Route path="/youtube" element={<YouTubePage />} />
                  <Route path="/meetings" element={<MeetingsPage />} />
                  
                  {/* Payment Routes */}
                  <Route path="/payment/success" element={<PaymentSuccessPage />} />
                  
                  {/* Legal Pages */}
                  <Route path="/terms" element={<TermsOfService />} />
                  <Route path="/data-policy" element={<DataPolicy />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/opportunity" element={<OpportunityPage />} />
                </Routes>
              </div>
            </main>
            <Footer />
            <Toaster position="top-center" />
            <VoiceFlowChat />
          </div>
        </AuthProvider>
      </Router>
    </TranslationProvider>
  );
}