import Link from "next/link";

export const metadata = {
  title: "Chord Studio - Explore, Practice & Create Musical Chords",
  description:
    "An interactive chord explorer, practice game, and progression builder powered by the Chords API. Learn music theory and improve your chord knowledge.",
};

export default function Home() {
  const features = [
    {
      id: "explorer",
      title: "🎵 Chord Explorer",
      description:
        "Browse and discover chords with detailed information and diagrams",
      href: "/explorer",
      color: "from-blue-500 to-blue-600",
    },
    {
      id: "practice",
      title: "🎮 Practice Game",
      description: "Test your chord knowledge with our interactive quiz game",
      href: "/practice",
      color: "from-green-500 to-green-600",
    },
    {
      id: "progression",
      title: "🎼 Progression Builder",
      description: "Create and play chord progressions with tempo control",
      href: "/progression",
      color: "from-purple-500 to-purple-600",
    },
  ];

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

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to Chord Studio
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive platform for learning, practicing, and creating with
            musical chords. Built with Next.js App Router and powered by the
            Chords API.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {features.map((feature) => (
            <Link key={feature.id} href={feature.href} className="group block">
              <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
                <div className={`h-2 bg-gradient-to-r ${feature.color}`}></div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{feature.description}</p>
                  <div className="flex items-center text-blue-600 group-hover:text-blue-700 transition-colors">
                    <span className="font-medium">Explore</span>
                    <svg
                      className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Features Overview */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            What You Can Do
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🔍</div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                Explore Chords
              </h4>
              <p className="text-gray-600">
                Browse through 68+ chords with detailed information, diagrams,
                and musical theory.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🎯</div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                Practice & Learn
              </h4>
              <p className="text-gray-600">
                Test your knowledge with our interactive quiz game and improve
                your chord recognition.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🎵</div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                Create Progressions
              </h4>
              <p className="text-gray-600">
                Build chord progressions with tempo control and common
                progression templates.
              </p>
            </div>
          </div>
        </div>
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
