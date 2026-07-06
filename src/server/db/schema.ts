import { mysqlTable, int, varchar, text, timestamp, mysqlEnum } from 'drizzle-orm/mysql-core';

/**
 * Contact form submissions
 */
export const contactMessages = mysqlTable('contact_messages', {
  id: int('id').primaryKey().autoincrement(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  subject: varchar('subject', { length: 255 }),
  message: text('message').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

/**
 * Photo shoot booking requests
 */
export const shootRequests = mysqlTable('shoot_requests', {
  id: int('id').primaryKey().autoincrement(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  phone: varchar('phone', { length: 50 }),
  shootType: mysqlEnum('shoot_type', [
    'portrait',
    'family',
    'pets',
    'headshots',
    'event',
    'other',
  ]).notNull(),
  preferredDate: varchar('preferred_date', { length: 100 }),
  preferredTime: varchar('preferred_time', { length: 100 }),
  location: varchar('location', { length: 255 }),
  notes: text('notes'),
  status: mysqlEnum('status', ['new', 'contacted', 'booked', 'completed', 'cancelled'])
    .default('new')
    .notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
