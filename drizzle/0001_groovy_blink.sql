CREATE TABLE `contact_messages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(200) NOT NULL,
	`email` varchar(320) NOT NULL,
	`subject` varchar(200),
	`message` text NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `contact_messages_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `preorders` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(200) NOT NULL,
	`email` varchar(320) NOT NULL,
	`phone` varchar(40),
	`format` enum('livro','ebook','pack') NOT NULL DEFAULT 'livro',
	`quantity` int NOT NULL DEFAULT 1,
	`delivery` enum('ctt','doc79') NOT NULL DEFAULT 'ctt',
	`notes` text,
	`total_cents` int NOT NULL DEFAULT 0,
	`status` enum('pending','confirmed','cancelled') NOT NULL DEFAULT 'pending',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `preorders_id` PRIMARY KEY(`id`)
);
