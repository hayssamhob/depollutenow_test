import React from 'react';

const Newsletter = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Depollute Now Newsletter
          </h2>
          <p className="mt-4 text-lg leading-6 text-gray-500">
            Stay updated with the latest news and insights about plastic pollution and solutions.
          </p>
        </div>
        <div className="mt-12">
          <iframe
            src="https://depollutenow.substack.com/embed"
            width="100%"
            height="800"
            style={{ border: '1px solid #EEE', background: 'white' }}
            frameBorder="0"
            scrolling="no"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Newsletter;
