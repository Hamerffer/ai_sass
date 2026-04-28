
import { pgTable, serial, text, timestamp, varchar, jsonb } from 'drizzle-orm/pg-core';

export const companies = pgTable('companies', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  website: text('website'),
  industry: varchar('industry', { length: 255 }),
  scrapedData: jsonb('scraped_data'), // Stores raw Crawlee markdown
  createdAt: timestamp('created_at').defaultNow(),
});

export const prospects = pgTable('prospects', {
  id: serial('id').primaryKey(),
  companyId: serial('company_id').references(() => companies.id),
  firstName: varchar('first_name', { length: 255 }).notNull(),
  lastName: varchar('last_name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).unique().notNull(),
  linkedinUrl: text('linkedin_url'),
  identifiedPainPoints: jsonb('identified_pain_points'), // Filled by LangGraph
  createdAt: timestamp('created_at').defaultNow(),
});

export const campaigns = pgTable('campaigns', {
  id: serial('id').primaryKey(),
  prospectId: serial('prospect_id').references(() => prospects.id),
  emailDraft: text('email_draft'),
  status: varchar('status', { length: 50 }).default('draft'), // draft, approved, sent
  createdAt: timestamp('created_at').defaultNow(),
});