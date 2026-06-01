DELETE FROM food
WHERE id NOT IN (
    SELECT MIN(id)
    FROM food
    GROUP BY name
);

CREATE UNIQUE INDEX `food_name_unique` ON `food` (`name`);--> statement-breakpoint
CREATE UNIQUE INDEX `name_idx` ON `food` (`name`);