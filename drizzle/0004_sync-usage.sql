CREATE TABLE `sync_usage` (
	`user_id` text PRIMARY KEY NOT NULL,
	`day` text NOT NULL,
	`syncs` integer NOT NULL,
	`items` integer NOT NULL,
	`attempt_rows` integer,
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade
);
