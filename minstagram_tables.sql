-- Minstagram database tables
-- Posts table
CREATE TABLE IF NOT EXISTS `minstagram_posts` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `author` VARCHAR(50) NOT NULL,
  `author_character_id` INT NOT NULL,
  `caption` TEXT,
  `media_path` TEXT,
  `media_type` ENUM('image', 'video') DEFAULT 'image',
  `likes_count` INT DEFAULT 0,
  `comments_count` INT DEFAULT 0,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `is_live` BOOLEAN DEFAULT FALSE,
  `live_viewers` TEXT DEFAULT '[]', -- JSON array of viewer character IDs
  INDEX `idx_author` (`author`),
  INDEX `idx_created_at` (`created_at`),
  INDEX `idx_is_live` (`is_live`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Comments table
CREATE TABLE IF NOT EXISTS `minstagram_comments` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `post_id` INT NOT NULL,
  `author` VARCHAR(50) NOT NULL,
  `author_character_id` INT NOT NULL,
  `text` TEXT NOT NULL,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`post_id`) REFERENCES `minstagram_posts`(`id`) ON DELETE CASCADE,
  INDEX `idx_post_id` (`post_id`),
  INDEX `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Likes table
CREATE TABLE IF NOT EXISTS `minstagram_likes` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `post_id` INT NOT NULL,
  `character_id` INT NOT NULL,
  `character_name` VARCHAR(50) NOT NULL,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`post_id`) REFERENCES `minstagram_posts`(`id`) ON DELETE CASCADE,
  UNIQUE KEY `unique_like` (`post_id`, `character_id`),
  INDEX `idx_post_id` (`post_id`),
  INDEX `idx_character_id` (`character_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Followers table (for user connections)
CREATE TABLE IF NOT EXISTS `minstagram_followers` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `follower_id` INT NOT NULL,
  `follower_name` VARCHAR(50) NOT NULL,
  `following_id` INT NOT NULL,
  `following_name` VARCHAR(50) NOT NULL,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY `unique_follow` (`follower_id`, `following_id`),
  INDEX `idx_follower` (`follower_id`),
  INDEX `idx_following` (`following_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Live streams data table
CREATE TABLE IF NOT EXISTS `minstagram_live_streams` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `streamer_id` INT NOT NULL,
  `streamer_name` VARCHAR(50) NOT NULL,
  `title` VARCHAR(255),
  `started_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `ended_at` DATETIME NULL,
  `max_viewers` INT DEFAULT 0,
  `is_active` BOOLEAN DEFAULT TRUE,
  INDEX `idx_streamer_id` (`streamer_id`),
  INDEX `idx_is_active` (`is_active`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
