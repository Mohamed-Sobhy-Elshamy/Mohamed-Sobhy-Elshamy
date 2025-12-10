import Link from 'next/link';

export default function Navigation() {
  return (
    <nav className="bg-gray-900 text-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-2xl font-bold text-red-600">
            FitZone
          </Link>
          <div className="flex gap-6">
            <Link
              href="/"
              className="hover:text-red-600 transition-colors"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="hover:text-red-600 transition-colors"
            >
              About
            </Link>
            <Link
              href="/trainers"
              className="hover:text-red-600 transition-colors"
            >
              Trainers
            </Link>
            <Link
              href="/gallery"
              className="hover:text-red-600 transition-colors"
            >
              Gallery
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
