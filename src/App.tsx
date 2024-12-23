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
import { PackagesPage } from '@/pages/investment/packages';
import { CSRCreditsPage } from '@/pages/about/csr-credits';
import { CheckoutPage } from '@/pages/payment/checkout';
import { PaymentSuccessPage } from '@/pages/payment/success';
import { ReferralPage } from '@/pages/with/[username]';
import { VoiceFlowChat } from '@/components/voiceflow/chat-widget';
import { BonusSidebar } from '@/components/layout/bonus-sidebar';
import DataPolicy from '@/components/legal/DataPolicy';
import TermsOfService from '@/components/legal/TermsOfService';
import Contact from '@/components/legal/Contact';
import OpportunityPage from './pages/opportunity';
import { RequireAuth } from '@/components/auth/require-auth';

export default function App() {
  return (
    <TranslationProvider>
      <Router>
        <AuthProvider>
          <div className="min-h-screen bg-gray-100 flex flex-col">
            {/* Urgent Banner */}
            <div className="bg-gradient-to-r from-red-500 to-purple-500 text-white">
              <div className="container mx-auto px-[1.5vw] py-[0.5vh] max-w-[90vw] dpi-scale">
                <Link to="/PNP/packages" className="block hover:opacity-90 transition-opacity">
                  <div className="flex items-center justify-center gap-[0.75vw]">
                    <span className="animate-pulse inline-block h-[0.75vh] w-[0.75vh] rounded-full bg-white"></span>
                    <p className="text-[1.2vh] dpi-text">
                      Limited Time Offer - Week 4: Get 235-210% CSR Bonus • TODAY'S BONUS: 230% - TOMORROW: 225%
                    </p>
                    <span className="text-[1vh] bg-white/20 rounded px-[0.75vw] py-[0.25vh] dpi-text">Click for details</span>
                  </div>
                </Link>
              </div>
            </div>
            <Navbar />
            <BonusSidebar />
            <main className="flex-grow pt-[12vh]">
              <div className="mx-auto px-[1.5vw] max-w-[90vw]">
                <Routes>
                  {/* Public Pages */}
                  <Route path="/" element={<Hero />} />
                  <Route path="/auth" element={
                    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-4 py-12 bg-white">
                      <AuthForm />
                    </div>
                  } />

                  {/* Main Features */}
                  <Route path="/onboarding" element={<OnboardingPage />} />
                  <Route path="/with/:username" element={<ReferralPage />} />
                  <Route path="/PNP/packages" element={<div className="mt-0"><PackagesPage /></div>} />
                  <Route path="/about/csr-credits" element={<CSRCreditsPage />} />
                  <Route path="/investment/packages" element={<Navigate to="/PNP/packages" replace />} />

                  {/* Payment Routes */}
                  <Route path="/payment/checkout" element={
                  <RequireAuth>
                    <CheckoutPage />
                  </RequireAuth>
                } />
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