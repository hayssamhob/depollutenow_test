import React from 'react';

const TermsOfService = () => {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6 text-gray-900">Terms of Service</h1>
      
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">1. Introduction</h2>
        <p className="mb-4 text-gray-700 leading-relaxed">
          Welcome to Depollute.now. These Terms of Service ("Terms") govern your use of our website and services 
          provided by Scaleness FZCO, located at Dubai Silicon Oasis, DDP, Building A1, Dubai, United Arab Emirates. 
          By accessing or using our services, you agree to be bound by these Terms.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">2. Service Description</h2>
        <p className="mb-4 text-gray-700 leading-relaxed">
          Depollute.now is a platform specializing in Original CSR Plastic Credits and PNP gift codes ("Services"). 
          Our services include:
        </p>
        <ul className="list-disc pl-8 mb-4 text-gray-700 space-y-2">
          <li>Purchase and management of Original CSR Plastic Credits</li>
          <li>Access to special bonus programs and promotional offers</li>
          <li>Secure transaction processing and code delivery</li>
          <li>Customer support and service assistance</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">3. Pricing and Payment Terms</h2>
        <p className="mb-4 text-gray-700 leading-relaxed">
          All prices are listed in euros (€) and are subject to change. Special promotions, including bonus rates, 
          are time-sensitive and may be modified or discontinued at our discretion. Payment processing is handled 
          through secure, industry-standard payment processors.
        </p>
        <div className="bg-gray-50 p-4 rounded-lg mb-4">
          <h3 className="font-semibold mb-2 text-gray-800">Important Payment Notes:</h3>
          <ul className="list-disc pl-8 text-gray-700 space-y-2">
            <li>All sales are final and non-refundable</li>
            <li>Bonus rates are subject to daily adjustments</li>
            <li>Transactions are processed in real-time</li>
            <li>Payment confirmation is required before code delivery</li>
          </ul>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">4. User Obligations</h2>
        <p className="mb-4 text-gray-700 leading-relaxed">
          As a user of our Services, you agree to:
        </p>
        <ul className="list-disc pl-8 mb-4 text-gray-700 space-y-2">
          <li>Provide accurate and complete information during registration and transactions</li>
          <li>Maintain the confidentiality of your account credentials</li>
          <li>Use the Services in compliance with applicable laws and regulations</li>
          <li>Not attempt to manipulate or abuse promotional offers or bonus programs</li>
          <li>Report any suspicious activity or unauthorized access immediately</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">5. Intellectual Property Rights</h2>
        <p className="mb-4 text-gray-700 leading-relaxed">
          All content, features, and functionality of our platform, including but not limited to text, graphics, 
          logos, button icons, images, and software, are the exclusive property of Scaleness FZCO and are 
          protected by international copyright, trademark, and other intellectual property laws.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">6. Limitation of Liability</h2>
        <p className="mb-4 text-gray-700 leading-relaxed">
          To the maximum extent permitted by law, Scaleness FZCO shall not be liable for any indirect, 
          incidental, special, consequential, or punitive damages arising from:
        </p>
        <ul className="list-disc pl-8 mb-4 text-gray-700 space-y-2">
          <li>Use or inability to use our Services</li>
          <li>Delays or disruptions in our Services</li>
          <li>Viruses or other malicious software obtained by accessing our Services</li>
          <li>Unauthorized access to or alteration of your transmissions or data</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">7. Changes to Terms</h2>
        <p className="mb-4 text-gray-700 leading-relaxed">
          We reserve the right to modify these Terms at any time. We will notify users of any material changes 
          via email or through our platform. Your continued use of our Services after such modifications 
          constitutes acceptance of the updated Terms.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">8. Governing Law</h2>
        <p className="mb-4 text-gray-700 leading-relaxed">
          These Terms shall be governed by and construed in accordance with the laws of Dubai and the United 
          Arab Emirates. Any disputes shall be subject to the exclusive jurisdiction of the courts of Dubai.
        </p>
      </section>

      <footer className="mt-12 pt-8 border-t border-gray-200 text-sm text-gray-600">
        <p className="font-semibold mb-2">Last updated: December 22, 2024</p>
        <div className="space-y-1">
          <p>Scaleness FZCO</p>
          <p>Dubai Silicon Oasis, DDP, Building A1</p>
          <p>Dubai, United Arab Emirates</p>
          <p className="mt-4">For any questions regarding these Terms, please contact us at legal@depollute.now</p>
        </div>
      </footer>
    </div>
  );
};

export default TermsOfService;
