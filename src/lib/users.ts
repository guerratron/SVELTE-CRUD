import { z } from 'zod';

// See https://zod.dev/?id=primitives for schema syntax
export const userSchema = z.object({
	id: z.string().regex(/^\d+$/).trim(),
	name: z.string().min(2).trim(),
	first: z.string().min(2).trim(),
	last: z.string().min(2).trim(),
	email: z.string().email().trim(),
	freg: z.iso.date(), //.safeParse(new Date())
	notes: z.string().max(100).trim()
});

type UserDB = z.infer<typeof userSchema>[];

// Set a global variable to preserve DB when Vite reloads.
const g = globalThis as unknown as { users: UserDB };

// Let's worry about id collisions later
export const userId = () => String(Math.random()).slice(2);

// A simple user "database"
export const users: UserDB = (g.users = g.users || [
	{
		id: userId(),
		name: 'Name',
		first: 'First',
		last: 'Last',
		email: 'name@first.last',
		freg: '2011-01-28',
		notes: 'Client Number 0'
	},
	{
		id: userId(),
		name: 'Very',
		first: 'Important',
		last: 'Client',
		email: 'important@example.com',
		freg: '2011-01-28',
		notes: 'Very Important Client'
	},
	{
		id: userId(),
		name: 'Super',
		first: 'Customer',
		last: 'One',
		email: 'super@example.com',
		freg: '1971-01-28',
		notes: 'Is Super'
	}
]);
