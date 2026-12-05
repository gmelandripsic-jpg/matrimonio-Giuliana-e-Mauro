import { boolean, integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'

export const rsvps = pgTable('rsvps', {
  id: serial('id').primaryKey(),
  fullName: text('full_name').notNull(),
  email: text('email').notNull(),
  attending: boolean('attending').notNull(),
  guests: integer('guests').notNull().default(1),
  allergies: text('allergies'),
  message: text('message'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})
