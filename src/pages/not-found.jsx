import { Link } from 'wouter';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4" style={{ background: 'hsl(30,33%,98%)' }}>
      <div className="text-8xl mb-6">🍽️</div>
      <h1 className="text-5xl font-display font-black text-gray-900 mb-4">404</h1>
      <p className="text-xl text-gray-500 mb-8">Oops! This page doesn't exist.</p>
      <Link href="/">
        <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-3.5 rounded-full transition-colors shadow-lg shadow-orange-200">
          Go back home
        </button>
      </Link>
    </div>
  );
}
