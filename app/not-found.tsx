import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      <h1 className="text-6xl font-bold text-orange-500">404</h1>
      <h2 className="text-2xl mt-4 mb-8">Page Not Found</h2>
      <p className="text-gray-400 mb-8">Sorry, the page you are looking for does not exist.</p>
      <Link href="/" className="px-6 py-3 bg-orange-500 text-white font-semibold rounded-full hover:bg-orange-600 transition-colors">
        Go Back Home
      </Link>
    </div>
  );
}