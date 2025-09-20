-- Test Admin Account Setup for GGRP Admin Panel
-- Run this SQL script in your GGRP database to create a test admin account
-- Password: admin123 (SHA-256 hashed)

-- Insert test account (ID 999 to avoid conflicts)
INSERT INTO `account_entity` (
    `id`, `promocode_my`, `promocode_my_reward`, `freeFamily`, `promocode`,
    `email`, `social_name`, `social_id`, `social_id_real`, 
    `social_name_register`, `social_id_register`, `social_id_real_register`, 
    `ip`, `ip_register`, `hash`, `hash_register`, 
    `login`, `password`, `donate`, `ban_end`, `ban_admin`, `ban_reason`, 
    `playtimecar`, `media`, `lucky_wheel`
) VALUES (
    999, NULL, 0, 0, NULL,
    'admin@ggrp.com', 'Test Admin', 'test_admin_999', 'test_admin_999_real',
    'Test Admin', 'test_admin_999', 'test_admin_999_real',
    '127.0.0.1', '127.0.0.1', 
    'TEST_HASH_FOR_ADMIN', 'TEST_HASH_FOR_ADMIN_REGISTER',
    'admin', '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9', 
    0, 0, 0, NULL, 0, 0, 0
);

-- Insert corresponding user entity with admin level 10
INSERT INTO `user_entity` (
    `id`, `admin_name`, `rp_name`, `chips`, `money`, `bank_money`, `bank_number`, `bank_tarif`,
    `crypto_money`, `crypto_number`, `exp`, `level`, `fraction`, `rank`, `fraction_warns`,
    `tag`, `position`, `skin`, `tattoos`, `dress`, `age`, `health`, `armour`, `water`, `food`,
    `social_number`, `prison`, `jail_time`, `jail_time_admin`, `jail_reason`, `jail_reason_admin`,
    `wanted_level`, `wanted_reason`, `hotkeys`, `heal_time`, `ill_data`, `job_stats_data`,
    `licenses_data`, `purchased_anims`, `quests_data`, `online`, `ban_end`, `ban_admin`,
    `ban_reason`, `warns_data`, `vehicles_limit`, `admin_level`, `helper_level`,
    `deliver_total`, `deliver_current`, `deliver_level`, `vip`, `vip_end`, `quest_line`,
    `success_item`, `achievements_item`, `date_reg`, `date_auth`, `played_time`,
    `family`, `familyRank`, `familyScores`, `familyReputationPoints`, `playtimecar`,
    `inventory_level`, `drift_best`, `roulette_storage`, `robberyTask_nextAvailableTime`,
    `isCasinoHelpShowed`, `farmerExp`, `selectedBag`, `isFreeChipTuningUsed`,
    `candyCount`, `lollipops`, `fish_stats`, `walkingStyle`, `_stats`, `accountId`, `partnerId`
) VALUES (
    999, 'TestAdmin', 'Test_Admin', 0, 50000, 100000, '', 0,
    0, NULL, 1000, 10, 0, 0, 0,
    NULL, '{"x":0,"y":0,"z":0,"h":0,"d":0}', '{}', '[]', '{}', 25, 100, 0, 1000, 1000,
    NULL, NULL, 0, 0, '', '', 0, NULL, '[0,0,0,0,0]', 0, '{}', '{}',
    '[]', '[]', '[]', 0, 0, 0, NULL, '[]', 0, 10, 0,
    0, 0, 0, NULL, 0, 0, '[]', '{}', 0, 1640995200, 0, 0,
    0, 0, 0, 0, 0, 0, NULL, 0, 0, 0, NULL, 0, 0, 0, '{}', 0, '{}', 999, NULL
);

-- Verify the admin account was created
SELECT 
    a.id, a.login, a.email, 
    u.rp_name, u.admin_level, u.admin_name
FROM account_entity a
LEFT JOIN user_entity u ON a.id = u.accountId
WHERE a.login = 'admin';

-- Check existing accounts and their admin levels
SELECT 
    a.id, a.login, a.email, a.social_name,
    u.rp_name, u.admin_level, u.admin_name, u.accountId
FROM account_entity a
LEFT JOIN user_entity u ON a.id = u.accountId
ORDER BY a.id;
