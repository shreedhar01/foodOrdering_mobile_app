CREATE TABLE `food` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`quantity` integer NOT NULL,
	`price` integer NOT NULL,
	`img` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `name_idx` ON `food` (`name`);--> statement-breakpoint
CREATE TABLE `users` (
	`id` integer PRIMARY KEY NOT NULL,
	`full_name` text NOT NULL,
	`email` text,
	`phone_number` text,
	`profile_image` text NOT NULL
);
