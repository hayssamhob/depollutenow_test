import React from 'react';

const DataPolicy = () => {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6 text-gray-900">Data Policy</h1>
      
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">1. Introduction</h2>
        <p className="mb-4 text-gray-700 leading-relaxed">
          At Depollute.now, we are committed to protecting your privacy and ensuring the security of your personal 
          information. This Data Policy explains how Scaleness FZCO ("we", "our", or "us") collects, uses, and 
          protects your data in accordance with the laws of Dubai and the United Arab Emirates, including Federal 
          Decree Law No. 45 of 2021 regarding Personal Data Protection.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">2. Information We Collect</h2>
        <div className="space-y-4">
          <h3 className="font-semibold text-gray-800">2.1 Personal Information</h3>
          <ul className="list-disc pl-8 text-gray-700 space-y-2">
            <li>Name and contact details</li>
            <li>Email address and password</li>
            <li>Company information (if applicable)</li>
            <li>Payment information</li>
          </ul>

          <h3 className="font-semibold text-gray-800 mt-4">2.2 Transaction Data</h3>
          <ul className="list-disc pl-8 text-gray-700 space-y-2">
            <li>Purchase history</li>
            <li>CSR Plastic Credits transactions</li>
            <li>Bonus program participation</li>
            <li>Gift code redemption records</li>
          </ul>

          <h3 className="font-semibold text-gray-800 mt-4">2.3 Technical Data</h3>
          <ul className="list-disc pl-8 text-gray-700 space-y-2">
            <li>IP address and location data</li>
            <li>Browser type and version</li>
            <li>Device information</li>
            <li>Usage patterns and preferences</li>
          </ul>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">3. How We Use Your Information</h2>
        <div className="bg-gray-50 p-4 rounded-lg mb-4">
          <h3 className="font-semibold mb-2 text-gray-800">Primary Purposes:</h3>
          <ul className="list-disc pl-8 text-gray-700 space-y-2">
            <li>Process and fulfill your orders</li>
            <li>Manage your CSR Plastic Credits account</li>
            <li>Calculate and apply bonus rates</li>
            <li>Provide customer support</li>
            <li>Send important service updates</li>
          </ul>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-semibold mb-2 text-gray-800">Secondary Purposes:</h3>
          <ul className="list-disc pl-8 text-gray-700 space-y-2">
            <li>Improve our services</li>
            <li>Analyze usage patterns</li>
            <li>Prevent fraud and ensure security</li>
            <li>Comply with legal obligations</li>
          </ul>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">4. Data Security</h2>
        <p className="mb-4 text-gray-700 leading-relaxed">
          We implement industry-standard security measures to protect your information, including:
        </p>
        <ul className="list-disc pl-8 mb-4 text-gray-700 space-y-2">
          <li>End-to-end encryption for sensitive data</li>
          <li>Regular security audits and updates</li>
          <li>Strict access controls and authentication</li>
          <li>Secure data centers in compliance with UAE regulations</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">5. Your Privacy Rights</h2>
        <p className="mb-4 text-gray-700 leading-relaxed">
          Under UAE Federal Decree Law No. 45 of 2021, you have the following rights:
        </p>
        <ul className="list-disc pl-8 mb-4 text-gray-700 space-y-2">
          <li>Access your personal data</li>
          <li>Request corrections to inaccurate data</li>
          <li>Request deletion of your data (where applicable)</li>
          <li>Object to certain data processing</li>
          <li>Receive your data in a portable format</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">6. Data Retention</h2>
        <p className="mb-4 text-gray-700 leading-relaxed">
          We retain your information for the following periods:
        </p>
        <ul className="list-disc pl-8 mb-4 text-gray-700 space-y-2">
          <li>Account information: As long as your account is active</li>
          <li>Transaction records: Minimum 5 years (UAE legal requirement)</li>
          <li>Communication records: 2 years after last interaction</li>
          <li>Technical logs: 90 days</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">7. International Data Transfers</h2>
        <p className="mb-4 text-gray-700 leading-relaxed">
          When we transfer data outside the UAE, we ensure:
        </p>
        <ul className="list-disc pl-8 mb-4 text-gray-700 space-y-2">
          <li>Compliance with UAE data protection laws</li>
          <li>Appropriate safeguards are in place</li>
          <li>Data transfer agreements meet legal requirements</li>
          <li>Recipients maintain adequate data protection standards</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">8. Contact Us</h2>
        <p className="mb-4 text-gray-700 leading-relaxed">
          For any privacy-related questions or to exercise your rights, contact our Data Protection Officer:
        </p>
        <div className="bg-gray-50 p-4 rounded-lg">
          <p className="text-gray-700">Email: privacy@depollute.now</p>
          <p className="text-gray-700">Phone: +971 4 XXX XXXX</p>
          <p className="text-gray-700">Address: Dubai Silicon Oasis, DDP, Building A1, Dubai, UAE</p>
        </div>
      </section>

      <footer className="mt-12 pt-8 border-t border-gray-200 text-sm text-gray-600">
        <p className="font-semibold mb-2">Last updated: December 22, 2024</p>
        <div className="space-y-1">
          <p>Scaleness FZCO</p>
          <p>Dubai Silicon Oasis, DDP, Building A1</p>
          <p>Dubai, United Arab Emirates</p>
        </div>
      </footer>
    </div>
  );
};

export default DataPolicy;
