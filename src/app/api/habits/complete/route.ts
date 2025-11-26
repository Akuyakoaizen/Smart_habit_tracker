import { prisma } from '@/lib/prisma';
import { addXP } from '@/lib/level';


export async function POST(req: Request) {
const body = await req.json();
const { habitId, userId } = body;


if (!habitId || !userId) return new Response(JSON.stringify({ error: 'Missing fields' }), { status: 400 });


const habit = await prisma.habit.findUnique({ where: { id: habitId } });
if (!habit) return new Response(JSON.stringify({ error: 'Habit not found' }), { status: 404 });


// Update streak
const updatedStreak = habit.streak + 1;


// Add points and level up
const user = await prisma.user.findUnique({ where: { id: userId } });
if (!user) return new Response(JSON.stringify({ error: 'User not found' }), { status: 404 });


const { newPoints, newLevel } = addXP(user.points, habit.points);


await prisma.habit.update({ where: { id: habitId }, data: { streak: updatedStreak } });
await prisma.user.update({ where: { id: userId }, data: { points: newPoints, level: newLevel } });


return new Response(JSON.stringify({ habitId, newStreak: updatedStreak, newPoints, newLevel }), { status: 200 });
}