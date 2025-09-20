-- SQL commands to fix the database schema
-- Run this script to drop problematic tables and let TypeORM recreate them with correct constraints

SET FOREIGN_KEY_CHECKS = 0;

-- Drop Minstagram tables
DROP TABLE IF EXISTS minstagram_comment_likes;
DROP TABLE IF EXISTS minstagram_comments;
DROP TABLE IF EXISTS minstagram_likes;
DROP TABLE IF EXISTS minstagram_posts;
DROP TABLE IF EXISTS minstagram_live_streams;
DROP TABLE IF EXISTS minstagram_follows;

-- Drop Chatter tables  
DROP TABLE IF EXISTS chatter_reply_likes;
DROP TABLE IF EXISTS chatter_replies;
DROP TABLE IF EXISTS chatter_likes;
DROP TABLE IF EXISTS chatter_messages;
DROP TABLE IF EXISTS chatter_follows;

-- Drop Gallery table
DROP TABLE IF EXISTS player_gallery;

SET FOREIGN_KEY_CHECKS = 1;

-- After running this script, restart your server to let TypeORM recreate the tables with proper constraints
