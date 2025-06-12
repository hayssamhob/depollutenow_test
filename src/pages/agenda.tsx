import { NextSeo } from 'next-seo';

const AgendaPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <NextSeo 
        title="Upcoming Events | Depollute Now"
        description="Join our upcoming events and workshops to learn more about environmental protection and sustainability."
      />
      
      <h1 className="text-3xl font-bold mb-8 text-center">Upcoming Events</h1>
      
      <div className="flex justify-center">
        <div className="w-full max-w-4xl">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <iframe
              src="https://lu.ma/embed/calendar/cal-Lvm6i0MtX7U73m1/events?lt=light"
              width="100%"
              height="600"
              frameBorder="0"
              style={{ border: '1px solid #bfcbda88', borderRadius: '4px' }}
              allowFullScreen
              aria-hidden="false"
              tabIndex={0}
            />
          </div>
          
          <div className="mt-6 text-center text-gray-600">
            <p>Can't see the calendar? <a 
              href="https://lu.ma/depollutenow" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-green-600 hover:underline"
            >
              View on Luma
            </a></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgendaPage;
