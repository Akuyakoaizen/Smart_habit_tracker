import NextAuth from 'next-auth';
import GithubProvider from 'next-auth/providers/github';
import { PrismaAdapter } from '@next-auth/prisma-adapter';
import { prisma } from './prisma';


export const authOptions = {
adapter: PrismaAdapter(prisma),
providers: [
GithubProvider({
clientId: process.env.GITHUB_ID!,
clientSecret: process.env.GITHUB_SECRET!,
}),
],
session: {
strategy: 'database',
},
callbacks: {
async session({ session, user }) {
if (session.user) {
session.user.id = user.id;
session.user.points = user.points;
session.user.level = user.level;
}
return session;
},
},
};


export default NextAuth(authOptions);