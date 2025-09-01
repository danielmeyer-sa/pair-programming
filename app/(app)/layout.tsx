import Navigation from "@/components/Navigation";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                🎸 Chord Studio
              </h1>
              <p className="text-gray-600 mt-1">
                Explore, practice, and create with musical chords
              </p>
            </div>
            <div className="text-sm text-gray-500">
              Powered by{" "}
              <a
                href="https://www.chords.alday.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                Chords API
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-500 text-sm">
            <p>
              Built with Next.js App Router and the amazing{" "}
              <a
                href="https://www.chords.alday.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                Chords API
              </a>
            </p>
            <p className="mt-2">
              A creative way to explore musical chords and improve your music
              theory knowledge
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
