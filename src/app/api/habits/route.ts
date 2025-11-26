import { prisma } from '@/lib/prisma';


export async function GET(req: Request) {
const { searchParams } = new URL(req.url);
const userId = searchParams.get('userId');


if (!userId)
return new Response(JSON.stringify({ error: 'Missing userId' }), { status: 400 });


const habits = await prisma.habit.findMany({
where: { userId },
orderBy: { createdAt: 'desc' },
});


return new Response(JSON.stringify(habits), { status: 200 });
}


export async function POST(req: Request) {
const body = await req.json();
const { userId, title, description, category } = body;


if (!userId || !title)
return new Response(JSON.stringify({ error: 'Missing fields' }), { status: 400 });


const newHabit = await prisma.habit.create({
data: {
userId,
title,
description,
category,
frequency: 'DAILY',
},
});


return new Response(JSON.stringify(newHabit), { status: 201 });