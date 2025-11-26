export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center justify-center px-4">
      <section className="text-center max-w-3xl space-y-6">
        <h1 className="text-5xl font-bold text-indigo-400">
          Welcome to SmartHabit
        </h1>
        <p className="text-gray-300 text-lg">
          Build better habits, track your progress, and level up your daily routine. SmartHabit makes habit tracking fun and engaging with points, streaks, and achievements.
        </p>
        <div className="space-x-4">
          <a
            href="/login"
            className="px-6 py-3 bg-indigo-600 rounded-lg text-white font-semibold hover:bg-indigo-500"
          >
            Get Started
          </a>
          <a
            href="/about"
            className="px-6 py-3 border border-indigo-600 rounded-lg text-indigo-400 hover:bg-gray-800"
          >
            Learn More
          </a>
        </div>
      </section>

      <section className="mt-16 w-full max-w-4xl grid md:grid-cols-3 gap-6">
        <div className="p-6 bg-gray-800 rounded-lg shadow hover:scale-105 transition-transform">
          <h2 className="text-xl font-bold text-indigo-400 mb-2">Track Habits</h2>
          <p className="text-gray-300">
            Add, edit, and monitor your daily habits with ease. Stay consistent and watch your streaks grow.
          </p>
        </div>
        <div className="p-6 bg-gray-800 rounded-lg shadow hover:scale-105 transition-transform">
          <h2 className="text-xl font-bold text-indigo-400 mb-2">Earn Points</h2>
          <p className="text-gray-300">
            Complete habits to earn points and level up. Gamification makes staying productive fun.
          </p>
        </div>
        <div className="p-6 bg-gray-800 rounded-lg shadow hover:scale-105 transition-transform">
          <h2 className="text-xl font-bold text-indigo-400 mb-2">Join the Community</h2>
          <p className="text-gray-300">
            Compare progress with friends or see how you rank on the leaderboard.
          </p>
        </div>
      </section>
    </main>
  );
}
