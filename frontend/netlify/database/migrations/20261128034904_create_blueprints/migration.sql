CREATE TABLE "blueprints" (
	"id" text PRIMARY KEY,
	"idea" text NOT NULL,
	"blueprint" jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
