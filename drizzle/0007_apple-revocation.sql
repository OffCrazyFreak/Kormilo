CREATE TABLE `apple_revocation` (
	`id` text PRIMARY KEY NOT NULL,
	`token` text NOT NULL,
	`token_type_hint` text NOT NULL,
	`attempts` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`expires_at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `apple_revocation_expires_idx` ON `apple_revocation` (`expires_at`);