import { defineConfig } from 'drizzle-kit';
import 'dotenv/config';  

export default defineConfig({
    
  schema: './src/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: "postgres://admin:password123@localhost:5432/ai_sales"
  },
});