import Link from 'next/link';

const Home = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-white">
      <div className="text-center p-8 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Welcome to Depollute Now
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Join us in our mission to reduce pollution and create a sustainable future.
        </p>
        <div className="space-x-4">
          <Link 
            href="/agenda" 
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
          >
            View Events Calendar
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
