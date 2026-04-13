import {
  pgTable,
  pgEnum,
  serial,
  varchar,
  text,
  integer,
  timestamp,
  jsonb,
  foreignKey,
  index,
} from 'drizzle-orm/pg-core';

// Enum for match status
export const matchStatusEnum = pgEnum('match_status', [
  'scheduled',
  'live',
  'finished',
]);

// Matches table
export const matches = pgTable(
  'matches',
  {
    id: serial('id').primaryKey(),
    sport: varchar('sport', { length: 50 }).notNull(),
    homeTeam: varchar('home_team', { length: 100 }).notNull(),
    awayTeam: varchar('away_team', { length: 100 }).notNull(),
    status: matchStatusEnum('status').notNull().default('scheduled'),
    startTime: timestamp('start_time').notNull(),
    endTime: timestamp('end_time'),
    homeScore: integer('home_score').notNull().default(0),
    awayScore: integer('away_score').notNull().default(0),
    createdAt: timestamp('created_at').notNull().defaultNow(),
  },
  (table) => ({
    statusIdx: index('idx_status').on(table.status),
    sportIdx: index('idx_sport').on(table.sport),
    startTimeIdx: index('idx_start_time').on(table.startTime),
  })
);

// Commentary table
export const commentary = pgTable(
  'commentary',
  {
    id: serial('id').primaryKey(),
    matchId: integer('match_id').notNull(),
    minute: integer('minute').notNull(),
    sequence: integer('sequence').notNull(),
    period: integer('period').notNull(),
    eventType: varchar('event_type', { length: 50 }).notNull(),
    actor: varchar('actor', { length: 100 }),
    team: varchar('team', { length: 100 }),
    message: text('message').notNull(),
    metadata: jsonb('metadata'),
    tags: text('tags').array(),
    createdAt: timestamp('created_at').notNull().defaultNow(),
  },
  (table) => ({
    matchIdFk: foreignKey({
      columns: [table.matchId],
      foreignColumns: [matches.id],
    }).onDelete('cascade'),
    matchIdIdx: index('idx_match_id').on(table.matchId),
    eventTypeIdx: index('idx_event_type').on(table.eventType),
    minuteIdx: index('idx_minute').on(table.minute),
  })
);

