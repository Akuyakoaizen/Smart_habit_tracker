export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center justify-start px-4 py-16">
      <section className="max-w-3xl text-center space-y-6">
        <h1 className="text-4xl font-bold text-indigo-400">About SmartHabit</h1>
        <p className="text-gray-300 text-lg">
          SmartHabit is designed to help you create and maintain positive habits with ease. Our platform combines modern design, gamification, and analytics to make habit tracking simple and fun.
        </p>
      </section>

      <section className="mt-12 max-w-4xl space-y-8">
        <div className="p-6 bg-gray-800 rounded-lg shadow hover:scale-105 transition-transform">
          <h2 className="text-2xl font-bold text-indigo-400 mb-2">Our Mission</h2>
          <p className="text-gray-300">
            We aim to empower individuals to live healthier, more productive lives by providing tools that make habit tracking engaging and rewarding.
          </p>
        </div>

        <div className="p-6 bg-gray-800 rounded-lg shadow hover:scale-105 transition-transform">
          <h2 className="text-2xl font-bold text-indigo-400 mb-2">How It Works</h2>
          <p className="text-gray-300">
            Create habits, complete them daily, and earn points. Track your streaks, reach new levels, and see your progress on the dashboard. Optional leaderboard lets you compete with friends for extra motivation.
          </p>
        </div>

        <div className="p-6 bg-gray-800 rounded-lg shadow hover:scale-105 transition-transform">
          <h2 className="text-2xl font-bold text-indigo-400 mb-2">Why Choose SmartHabit</h2>
          <p className="text-gray-300">
            Simple, modern, and gamified. SmartHabit keeps you motivated with rewards, streaks, and progress insights so building lasting habits feels fun.
          </p>
        </div>
      </section>
    </main>
  );
}
