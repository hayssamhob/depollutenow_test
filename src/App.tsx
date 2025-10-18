import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import { Hero } from '@/components/home/hero';
import { AuthForm } from '@/components/auth/auth-form';
import { DashboardPage } from '@/pages/dashboard';
import { ReferralPage } from '@/pages/with/[username]';
import { VoiceFlowChat } from '@/components/voiceflow/chat-widget';
import { AuthProvider } from '@/components/auth/auth-provider';
import { TranslationProvider } from '@/components/i18n/translation-provider';
import { OnboardingPage } from '@/pages/onboarding';
import { PackagesPage } from '@/pages/plan/packages';
import { CommunityPage } from '@/pages/community';
import { ResourcesPage } from '@/pages/resources';
import { CheckoutPage } from '@/pages/payment/checkout';
import { PaymentSuccessPage } from '@/pages/payment/success';
import { FloatingLanguageSwitcher } from '@/components/floating-language-switcher';
import { RequireAuth } from '@/components/auth/require-auth';
import { TranslationManagerButton } from '@/components/admin/TranslationManagerButton';
import { OnPageEditProvider } from '@/contexts/OnPageEditContext';

export default function App() {
  return (
    <TranslationProvider>
      <OnPageEditProvider>
        <Router>
          <AuthProvider>
          <div className="min-h-screen bg-gray-50">
            <main className="">
              <Routes>
                <Route path="/" element={<Hero />} />
                <Route path="/auth" element={
                  <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-4 py-12 bg-white">
                    <AuthForm />
                  </div>
                } />
                <Route path="/onboarding" element={<OnboardingPage />} />
                <Route path="/dashboard/*" element={<DashboardPage />} />
                <Route path="/with/:username" element={<ReferralPage />} />
                <Route path="/plan/packages" element={<PackagesPage />} />
                <Route path="/community" element={<CommunityPage />} />
                <Route path="/resources" element={<ResourcesPage />} />
                <Route path="/payment/checkout" element={
                  <RequireAuth>
                    <CheckoutPage />
                  </RequireAuth>
                } />
                <Route path="/payment/success" element={<PaymentSuccessPage />} />
              </Routes>
            </main>
            <Toaster position="top-center" />
            <VoiceFlowChat />
            <FloatingLanguageSwitcher />
            <TranslationManagerButton />
          </div>
        </AuthProvider>
      </Router>
      </OnPageEditProvider>
    </TranslationProvider>
  );
}