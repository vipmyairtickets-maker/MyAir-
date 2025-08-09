-- CreateTable
CREATE TABLE `clients` (
    `id` VARCHAR(36) NOT NULL,
    `first_name` VARCHAR(50) NULL,
    `last_name` VARCHAR(50) NULL,
    `email` VARCHAR(100) NULL,
    `phone` VARCHAR(20) NULL,
    `created_at` TIMESTAMP(0) NULL DEFAULT CURRENT_TIMESTAMP(0),
    `user_id` CHAR(36) NULL,

    INDEX `fk_user_id`(`user_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `flights` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `flight_number` VARCHAR(20) NOT NULL,
    `departure_city` VARCHAR(50) NOT NULL,
    `arrival_city` VARCHAR(50) NOT NULL,
    `departure_time` DATETIME(0) NOT NULL,
    `arrival_time` DATETIME(0) NOT NULL,
    `selected_seat` VARCHAR(255) NULL,
    `created_at` TIMESTAMP(0) NULL DEFAULT CURRENT_TIMESTAMP(0),
    `airline_logo` VARCHAR(255) NULL,
    `service_class` VARCHAR(50) NULL,
    `transaction_id` VARCHAR(255) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `hotel_payments` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `transaction_id` VARCHAR(100) NOT NULL,
    `client_email` VARCHAR(255) NULL,
    `amount` DECIMAL(10, 2) NULL,
    `currency` VARCHAR(10) NULL DEFAULT 'EUR',
    `hotel_data` JSON NOT NULL,
    `guest_data` JSON NOT NULL,
    `check_in_date` DATE NULL,
    `check_out_date` DATE NULL,
    `guests` INTEGER NULL,
    `phone` VARCHAR(50) NULL,
    `nationality` VARCHAR(100) NULL,
    `payment_status` VARCHAR(50) NULL DEFAULT 'pending',
    `created_at` TIMESTAMP(0) NULL DEFAULT CURRENT_TIMESTAMP(0),

    UNIQUE INDEX `transaction_id`(`transaction_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `hotels` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(255) NULL,
    `city_name` VARCHAR(255) NULL,
    `country_code` VARCHAR(10) NULL,
    `price` DECIMAL(10, 2) NULL,
    `rating` DECIMAL(3, 2) NULL,
    `photos` JSON NULL,
    `created_at` TIMESTAMP(0) NULL DEFAULT CURRENT_TIMESTAMP(0),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `jwt_users` (
    `id` CHAR(36) NOT NULL,
    `email` VARCHAR(255) NOT NULL,
    `username` VARCHAR(255) NOT NULL,
    `password_hash` VARCHAR(255) NOT NULL,
    `avatar` VARCHAR(255) NULL,
    `verification_code` VARCHAR(6) NULL,
    `is_verified` BOOLEAN NULL DEFAULT false,
    `refresh_hash` VARCHAR(255) NULL,
    `created_at` TIMESTAMP(0) NULL DEFAULT CURRENT_TIMESTAMP(0),
    `updated_at` TIMESTAMP(0) NULL DEFAULT CURRENT_TIMESTAMP(0),

    UNIQUE INDEX `email`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `payment_flights` (
    `payment_id` INTEGER NOT NULL,
    `flight_id` INTEGER NOT NULL,

    INDEX `fk_flight_id`(`flight_id`),
    PRIMARY KEY (`payment_id`, `flight_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `payments` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `client_id` VARCHAR(36) NULL,
    `amount` DECIMAL(10, 2) NOT NULL,
    `currency` VARCHAR(10) NOT NULL,
    `payment_status` VARCHAR(20) NOT NULL,
    `created_at` TIMESTAMP(0) NULL DEFAULT CURRENT_TIMESTAMP(0),
    `flight_id` INTEGER NULL,
    `passenger_name` VARCHAR(255) NULL,
    `selected_seat` VARCHAR(255) NULL,
    `departure_date` DATETIME(0) NULL,
    `arrival_date` DATETIME(0) NULL,
    `transaction_id` VARCHAR(255) NOT NULL,
    `flight_data` JSON NULL,
    `card_number` VARCHAR(32) NULL,

    UNIQUE INDEX `transaction_id`(`transaction_id`),
    INDEX `fk_client_id`(`client_id`),
    INDEX `payments_ibfk_2`(`flight_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `popular_hotels` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `hotel_id` VARCHAR(50) NULL,
    `name` VARCHAR(255) NULL,
    `city` VARCHAR(100) NULL,
    `country_code` VARCHAR(5) NULL,
    `price` DECIMAL(10, 2) NULL,
    `rating` DECIMAL(3, 2) NULL,
    `description` TEXT NULL,
    `photos` JSON NULL,
    `created_at` TIMESTAMP(0) NULL DEFAULT CURRENT_TIMESTAMP(0),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `short_links` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `short_code` VARCHAR(16) NOT NULL,
    `transaction_id` VARCHAR(64) NOT NULL,
    `description` TEXT NULL,
    `created_at` DATETIME(0) NULL DEFAULT CURRENT_TIMESTAMP(0),
    `expiry_time` DATETIME(0) NULL,

    UNIQUE INDEX `short_code`(`short_code`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `transaction_aliases` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `old_transaction_id` VARCHAR(100) NOT NULL,
    `new_transaction_id` VARCHAR(100) NOT NULL,
    `created_at` TIMESTAMP(0) NULL DEFAULT CURRENT_TIMESTAMP(0),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `users` (
    `id` CHAR(36) NOT NULL,
    `email` VARCHAR(255) NOT NULL,
    `username` VARCHAR(255) NOT NULL,
    `password_hash` VARCHAR(255) NOT NULL,
    `verification_code` VARCHAR(6) NULL,
    `is_verified` BOOLEAN NULL DEFAULT false,
    `reset_token` VARCHAR(6) NULL,
    `session_token` VARCHAR(255) NULL,
    `created_at` TIMESTAMP(0) NULL DEFAULT CURRENT_TIMESTAMP(0),
    `updated_at` TIMESTAMP(0) NULL DEFAULT CURRENT_TIMESTAMP(0),

    UNIQUE INDEX `email`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `shared_tickets` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `token` VARCHAR(64) NOT NULL,
    `flight_id` INTEGER NOT NULL,
    `email` VARCHAR(255) NULL,
    `paid` BOOLEAN NOT NULL DEFAULT false,
    `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `expires_at` TIMESTAMP(0) NOT NULL,

    UNIQUE INDEX `shared_tickets_token_key`(`token`),
    INDEX `idx_flight_id`(`flight_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `monobank_links` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `transaction_id` VARCHAR(255) NULL,
    `token` VARCHAR(64) NULL,
    `created_at` TIMESTAMP(0) NULL DEFAULT CURRENT_TIMESTAMP(0),
    `link` VARCHAR(255) NULL,
    `order_id` VARCHAR(255) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `clients` ADD CONSTRAINT `clients_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `payment_flights` ADD CONSTRAINT `payment_flights_ibfk_1` FOREIGN KEY (`payment_id`) REFERENCES `payments`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `payment_flights` ADD CONSTRAINT `payment_flights_ibfk_2` FOREIGN KEY (`flight_id`) REFERENCES `flights`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `payments` ADD CONSTRAINT `fk_client_id` FOREIGN KEY (`client_id`) REFERENCES `clients`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `payments` ADD CONSTRAINT `payments_ibfk_2` FOREIGN KEY (`flight_id`) REFERENCES `flights`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `shared_tickets` ADD CONSTRAINT `shared_ticket_fk` FOREIGN KEY (`flight_id`) REFERENCES `flights`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
