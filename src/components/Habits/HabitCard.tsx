interface Habit {
  title: string;
  description?: string | null;
  points?: number;
}

export default function HabitCard({ habit }: { habit: Habit }) {
  return (
	<div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
	  <h3 className="font-semibold">{habit.title}</h3>
	  <p className="text-sm text-gray-500 dark:text-gray-400">{habit.description}</p>

	  <div className="mt-3 flex items-center justify-between">
		<span className="text-xs">Points: {habit.points}</span>
		<button className="px-3 py-1 text-sm rounded bg-indigo-600 text-white">Complete</button>
	  </div>
	</div>
  );
}