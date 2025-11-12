import { defineConfig } from 'drizzle-kit';

export default defineConfig({
	schema: './src/db/schema.ts',
	out: './drizzle', // folder hasil generate
	dialect: 'postgresql', // atau "sqlite", "mysql" sesuai DB kamu
	dbCredentials: {
		url: process.env.DATABASE_URL!, // pastikan sudah ada di .env
	},
});
