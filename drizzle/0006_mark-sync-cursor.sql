CREATE TABLE `mark_sync_cursor` (
	`user_id` text NOT NULL,
	`browser_id` text NOT NULL,
	`sequence` integer NOT NULL,
	PRIMARY KEY(`user_id`, `browser_id`),
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade
);
