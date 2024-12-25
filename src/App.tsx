import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/layout';
import { BonusBanner } from './components/shared/bonus-banner';
import { AdminToggle } from './components/cms/AdminToggle';
import HomePage from './pages/home';
import { AuthForm } from './components/auth/auth-form';
import OnboardingPage from './pages/onboarding';
import ReferralPage from './pages/with/[username]';
import PNPPackagesPage from './pages/pnp/packages';
import CSROriginalPage from './pages/csr-original';
import YouTubePage from './pages/youtube';
import MeetingsPage from './pages/meetings';
import AdminDashboard from './pages/admin';
import PaymentSuccessPage from './pages/payment/success';
import TermsOfService from './components/legal/TermsOfService';
import DataPolicy from './components/legal/DataPolicy';
import Contact from './components/legal/Contact';
import OpportunityPage from './pages/opportunity';
import ResourcesPage from './pages/resources';
import CommunityPage from './pages/community';
import DashboardPage from './pages/dashboard';
import LandingPageEditor from './pages/landing-page-editor';
import { Navbar } from './components/layout/navbar';
import Footer from './components/layout/footer';
import { Toaster } from 'sonner';
import { BonusSidebar } from './components/layout/bonus-sidebar';
import { VoiceFlowChat } from './components/voiceflow/chat-widget';

function NotFound() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 py-24 sm:py-32 lg:px-8">
      <div className="text-center">
        <p className="text-base font-semibold text-indigo-600">404</p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">Page not found</h1>
        <p className="mt-6 text-base leading-7 text-gray-600">Sorry, we couldn't find the page you're looking for.</p>
        <div className="mt-10">
          <a href="/" className="text-sm font-semibold leading-7 text-indigo-600">
            <span aria-hidden="true">&larr;</span> Back to home
          </a>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <BonusBanner />
      <Navbar />
      <AdminToggle />
      <Layout>
        <div className="min-h-screen">
          <BonusBanner />
          <Navbar />
          {/* Adjust margin-top to account for banner (5px) + navbar (80px) height */}
          <main className="mt-[85px]">
            <div className="mx-auto">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<AuthForm mode="login" />} />
                <Route path="/register" element={<AuthForm mode="register" />} />
                <Route path="/auth" element={<AuthForm />} />
                <Route path="/onboarding" element={<OnboardingPage />} />
                <Route path="/with/:username" element={<ReferralPage />} />
                <Route path="/pnp/packages" element={<PNPPackagesPage />} />
                <Route path="/csr-original" element={<CSROriginalPage />} />
                <Route path="/investment/packages" element={<PNPPackagesPage />} />
                <Route path="/youtube" element={<YouTubePage />} />
                <Route path="/meetings" element={<MeetingsPage />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/pages/:id/edit" element={<AdminDashboard />} />
                <Route path="/payment/success" element={<PaymentSuccessPage />} />
                <Route path="/terms" element={<TermsOfService />} />
                <Route path="/data-policy" element={<DataPolicy />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/opportunity" element={<OpportunityPage />} />
                <Route path="/resources" element={<ResourcesPage />} />
                <Route path="/community" element={<CommunityPage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/landing-page-editor" element={<LandingPageEditor />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
          </main>
        </div>
      </Layout>
      <BonusSidebar />
      <Footer />
      <Toaster position="top-center" />
      <VoiceFlowChat />
    </div>
  );
}

export function AppLayout() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <div className="fixed top-0 left-0 right-0 z-50">
        <BonusBanner />
        <Navbar />
      </div>
      <div className="mt-[74px]"> {/* Height of banner (40px) + navbar (34px) */}
        <main>
          <div className="mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
      <BonusSidebar />
      <Footer />
      <AdminToggle />
      <Toaster position="top-center" />
      <VoiceFlowChat />
    </div>
  );
}