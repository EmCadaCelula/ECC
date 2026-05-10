ALTER TABLE `preorders` ADD `stripe_session_id` varchar(255);--> statement-breakpoint
ALTER TABLE `preorders` ADD `stripe_payment_intent_id` varchar(255);--> statement-breakpoint
ALTER TABLE `preorders` ADD `payment_status` varchar(32);--> statement-breakpoint
ALTER TABLE `preorders` ADD `paid_at` timestamp;