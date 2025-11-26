import { prisma } from '@/lib/prisma';


export async function GET() {
const leaderboard = await prisma.user.findMany({
orderBy: { points: 'desc' },
take: 10,
select: { id: true, name: true, points: true, level: true },
});
return new Response(JSON.stringify(leaderboard), { status: 200 });
}