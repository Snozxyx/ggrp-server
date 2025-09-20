-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jul 29, 2025 at 02:15 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `ggrp`
--

DELIMITER $$
--
-- Procedures
--
CREATE DEFINER=`root`@`localhost` PROCEDURE `InsertItemData` (IN `in_data_id` VARCHAR(32), IN `in_item_id` SMALLINT, IN `in_item_count` SMALLINT, IN `in_item_data` VARCHAR(46), IN `in_location` VARCHAR(24), IN `in_slotId` SMALLINT)   BEGIN
	DECLARE rId INT DEFAULT 0; 
	INSERT INTO `items_data`(`data_id`, `item_id`, `item_count`, `item_data`, `location`, `slotId`) VALUES (in_data_id, in_item_id, in_item_count, in_item_data, in_location, in_slotId);
	SET rId = LAST_INSERT_ID(); 
	SELECT rId;
END$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `SelectItemsData` (IN `in_data_id` VARCHAR(32))   BEGIN
	SELECT * FROM `items_data` WHERE `data_id` = in_data_id ORDER BY `slotId` ASC;
END$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `UpdateItemData` (IN `in_data_id` VARCHAR(32), IN `in_item_count` SMALLINT, IN `in_item_data` VARCHAR(46), IN `in_location` VARCHAR(24), IN `in_slotId` SMALLINT, IN `in_auto_id` INT)  COMMENT 'Inventory update' BEGIN
	UPDATE `items_data` SET `data_id` = in_data_id, `item_count` = in_item_count, `item_data` = in_item_data, `location` = in_location, `slotId` = in_slotId WHERE `auto_id` = in_auto_id LIMIT 1;
END$$

DELIMITER ;

-- --------------------------------------------------------

--
-- Table structure for table `account_entity`
--

CREATE TABLE `account_entity` (
  `id` int(11) NOT NULL,
  `promocode_my` varchar(100) DEFAULT NULL,
  `promocode_my_reward` int(11) NOT NULL DEFAULT 0,
  `freeFamily` int(11) NOT NULL DEFAULT 0,
  `promocode` varchar(100) DEFAULT NULL,
  `email` varchar(100) NOT NULL,
  `social_name` varchar(100) NOT NULL,
  `social_id` varchar(100) NOT NULL,
  `social_id_real` varchar(100) NOT NULL,
  `social_name_register` varchar(100) NOT NULL,
  `social_id_register` varchar(100) NOT NULL,
  `social_id_real_register` varchar(100) NOT NULL,
  `ip` varchar(100) NOT NULL,
  `ip_register` varchar(100) NOT NULL,
  `hash` varchar(200) NOT NULL,
  `hash_register` varchar(200) NOT NULL,
  `login` varchar(100) NOT NULL,
  `password` varchar(400) NOT NULL,
  `donate` int(11) NOT NULL DEFAULT 0,
  `ban_end` int(11) NOT NULL DEFAULT 0,
  `ban_admin` int(11) NOT NULL DEFAULT 0,
  `ban_reason` varchar(500) DEFAULT NULL,
  `playtimecar` int(11) NOT NULL DEFAULT 0,
  `media` tinyint(4) NOT NULL DEFAULT 0,
  `lucky_wheel` int(11) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `account_entity`
--

INSERT INTO `account_entity` (`id`, `promocode_my`, `promocode_my_reward`, `freeFamily`, `promocode`, `email`, `social_name`, `social_id`, `social_id_real`, `social_name_register`, `social_id_register`, `social_id_real_register`, `ip`, `ip_register`, `hash`, `hash_register`, `login`, `password`, `donate`, `ban_end`, `ban_admin`, `ban_reason`, `playtimecar`, `media`, `lucky_wheel`) VALUES

-- --------------------------------------------------------

--
-- Table structure for table `bank_history_entity`
--

CREATE TABLE `bank_history_entity` (
  `id` int(11) NOT NULL,
  `text` varchar(1024) NOT NULL,
  `type` varchar(1024) NOT NULL,
  `sum` int(11) NOT NULL,
  `bank_number` varchar(1024) NOT NULL,
  `target` varchar(100) NOT NULL,
  `ticket` varchar(100) NOT NULL,
  `time` int(11) NOT NULL,
  `userId` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- Table structure for table `battle_pass_entity`
--

CREATE TABLE `battle_pass_entity` (
  `id` int(11) NOT NULL,
  `exp` int(11) NOT NULL DEFAULT 0,
  `battlePassId` varchar(50) NOT NULL,
  `receivedRewards` varchar(1024) NOT NULL,
  `globalTaskProgress` varchar(512) NOT NULL,
  `basicTasksProgress` varchar(1024) NOT NULL,
  `expReward` int(11) NOT NULL DEFAULT 0,
  `userId` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- Table structure for table `black_list_entity`
--

CREATE TABLE `black_list_entity` (
  `id` int(11) NOT NULL,
  `social_name` varchar(100) NOT NULL,
  `admin` varchar(100) NOT NULL,
  `reason` varchar(500) NOT NULL,
  `time` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- Table structure for table `business_clients_rating_entity`
--

CREATE TABLE `business_clients_rating_entity` (
  `id` int(11) NOT NULL,
  `itemName` varchar(255) NOT NULL,
  `count` int(11) NOT NULL,
  `businessId` int(11) NOT NULL,
  `money` int(11) NOT NULL,
  `userId` int(11) NOT NULL,
  `time` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `business_clients_rating_entity`
--

INSERT INTO `business_clients_rating_entity` (`id`, `itemName`, `count`, `businessId`, `money`, `userId`, `time`) VALUES
(1, 'Phone', 1, 9, 2200, 5, 1753788845),
(2, 'Sim card', 1, 9, 200, 5, 1753788845);

-- --------------------------------------------------------

--
-- Table structure for table `business_entity`
--

CREATE TABLE `business_entity` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `mafiaOwner` int(11) NOT NULL DEFAULT 0,
  `type` int(11) NOT NULL DEFAULT 0,
  `sub_type` int(11) NOT NULL DEFAULT 0,
  `dimension` int(11) NOT NULL DEFAULT 0,
  `money` int(11) NOT NULL DEFAULT 0,
  `reserve_money` int(11) NOT NULL DEFAULT 0,
  `tax` int(11) NOT NULL DEFAULT 0,
  `price` int(11) NOT NULL DEFAULT 0,
  `upgrade` int(11) NOT NULL DEFAULT 0,
  `param1` int(11) NOT NULL DEFAULT 0,
  `donate` int(11) NOT NULL DEFAULT 0,
  `multiple_price` int(11) NOT NULL DEFAULT 2,
  `max_per_day` int(11) NOT NULL DEFAULT 0,
  `positions_data` varchar(2048) NOT NULL DEFAULT '[]',
  `bankId` int(11) NOT NULL DEFAULT 0,
  `catalog_data` text NOT NULL,
  `userId` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `business_entity`
--

INSERT INTO `business_entity` (`id`, `name`, `mafiaOwner`, `type`, `sub_type`, `dimension`, `money`, `reserve_money`, `tax`, `price`, `upgrade`, `param1`, `donate`, `multiple_price`, `max_per_day`, `positions_data`, `bankId`, `catalog_data`, `userId`) VALUES

INSERT INTO `business_entity` (`id`, `name`, `mafiaOwner`, `type`, `sub_type`, `dimension`, `money`, `reserve_money`, `tax`, `price`, `upgrade`, `param1`, `donate`, `multiple_price`, `max_per_day`, `positions_data`, `bankId`, `catalog_data`, `userId`) VALUES

INSERT INTO `business_entity` (`id`, `name`, `mafiaOwner`, `type`, `sub_type`, `dimension`, `money`, `reserve_money`, `tax`, `price`, `upgrade`, `param1`, `donate`, `multiple_price`, `max_per_day`, `positions_data`, `bankId`, `catalog_data`, `userId`) VALUES

-- --------------------------------------------------------

--
-- Table structure for table `business_history_entity`
--

CREATE TABLE `business_history_entity` (
  `id` int(11) NOT NULL,
  `text` varchar(1024) NOT NULL,
  `type` varchar(30) NOT NULL,
  `sum` int(11) NOT NULL,
  `time` int(11) NOT NULL DEFAULT 0,
  `businessId` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `business_history_entity`
--

INSERT INTO `business_history_entity` (`id`, `text`, `type`, `sum`, `time`, `businessId`) VALUES

-- --------------------------------------------------------

--
-- Table structure for table `business_tax_log_entity`
--

CREATE TABLE `business_tax_log_entity` (
  `id` int(11) NOT NULL,
  `userId` int(11) NOT NULL,
  `businessId` int(11) NOT NULL,
  `money` int(11) NOT NULL,
  `time` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- Table structure for table `donate_entity`
--

CREATE TABLE `donate_entity` (
  `id` int(11) NOT NULL,
  `sum` int(11) NOT NULL DEFAULT 0,
  `account` int(11) NOT NULL DEFAULT 0,
  `status` int(11) NOT NULL DEFAULT 0,
  `paytype` varchar(255) NOT NULL DEFAULT '',
  `paynumber` varchar(255) NOT NULL DEFAULT ''
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- Table structure for table `dress_entity`
--

CREATE TABLE `dress_entity` (
  `id` int(11) NOT NULL,
  `name` varchar(1024) NOT NULL,
  `price` int(11) NOT NULL DEFAULT 0,
  `category` int(11) NOT NULL DEFAULT 0,
  `male` int(11) NOT NULL DEFAULT 1,
  `forCreate` int(11) NOT NULL DEFAULT 0,
  `forBox` int(11) NOT NULL DEFAULT 0,
  `forMedia` int(11) NOT NULL DEFAULT -1,
  `forBattlePass` tinyint(4) NOT NULL DEFAULT 0,
  `donateBlock` tinyint(4) NOT NULL DEFAULT 0,
  `datas` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `dress_entity`
--

INSERT INTO `dress_entity` (`id`, `name`, `price`, `category`, `male`, `forCreate`, `forBox`, `forMedia`, `forBattlePass`, `donateBlock`, `datas`) VALUES

-- --------------------------------------------------------

--
-- Table structure for table `duel_rating_entity`
--

CREATE TABLE `duel_rating_entity` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `userId` int(11) NOT NULL DEFAULT 0,
  `wins` int(11) NOT NULL DEFAULT 0,
  `defeates` int(11) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- Table structure for table `family_entity`
--

CREATE TABLE `family_entity` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `points` int(11) NOT NULL DEFAULT 0,
  `seasonPoints` int(11) NOT NULL DEFAULT 0,
  `cargo` int(11) NOT NULL DEFAULT 0,
  `money` int(11) NOT NULL DEFAULT 0,
  `donate` int(11) NOT NULL DEFAULT 0,
  `level` int(11) NOT NULL DEFAULT 1,
  `wins` int(11) NOT NULL DEFAULT 0,
  `upgrades` varchar(200) NOT NULL DEFAULT '{}',
  `contracts` varchar(200) NOT NULL DEFAULT '{}',
  `ranks` varchar(1024) NOT NULL DEFAULT '[{"id":1,"name":"Teilnehmer/in","rules":[],"isPermament":true},{"id":2,"name":"Помощник","rules":[]},{"id":3,"name":"Заместитель","rules":[4,3,5],"isSoOwner":true},{"id":4,"name":"Besitzer","rules":[1,2,3,4,5],"isOwner":true}]',
  `biography` varchar(500) NOT NULL DEFAULT '',
  `reputation_type` smallint(6) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- Table structure for table `fractions_entity`
--

CREATE TABLE `fractions_entity` (
  `id` int(11) NOT NULL,
  `fractionId` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `desc` varchar(255) NOT NULL,
  `icon` varchar(255) NOT NULL,
  `gos` tinyint(4) NOT NULL,
  `police` tinyint(4) NOT NULL,
  `government` tinyint(4) NOT NULL,
  `mafia` tinyint(4) NOT NULL,
  `gang` tinyint(4) NOT NULL,
  `color` varchar(255) NOT NULL,
  `blipgangcolor` int(11) NOT NULL,
  `codes_str` varchar(255) NOT NULL,
  `spawn_str` varchar(512) NOT NULL,
  `armour_male_str` varchar(255) NOT NULL,
  `armour_female_str` varchar(255) NOT NULL,
  `armour_male_small_str` varchar(255) NOT NULL,
  `armour_female_small_str` varchar(255) NOT NULL,
  `armorName` varchar(255) NOT NULL,
  `fractionChestsList` varchar(255) NOT NULL,
  `fractionRanks` varchar(8192) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `fractions_entity`
--

INSERT INTO `fractions_entity` (`id`, `fractionId`, `name`, `desc`, `icon`, `gos`, `police`, `government`, `mafia`, `gang`, `color`, `blipgangcolor`, `codes_str`, `spawn_str`, `armour_male_str`, `armour_female_str`, `armour_male_small_str`, `armour_female_small_str`, `armorName`, `fractionChestsList`, `fractionRanks`) VALUES
(1, 1, 'Government', 'Government', 'GOV', 1, 1, 1, 0, 0, '#ffffff', 0, '{}', '{\"x\": -549.89, \"y\": -184.01, \"z\": 47.90, \"h\": 131}', '{\"drawable\": 68, \"texture\": 1}', '{\"drawable\": 58, \"texture\": 1}', '{\"drawable\": 68, \"texture\": 1}', '{\"drawable\": 58, \"texture\": 1}', 'GovernmentArmor', '{}', '[{\"name\":\"Trainee\",\"salary\":2500},{\"name\":\"Junior Secretary\",\"salary\":2500},{\"name\":\"Junior Officer of the USSS\",\"salary\":2500},{\"name\":\"Secretary\",\"salary\":2900},{\"name\":\"Lawyer\",\"salary\":3000},{\"name\":\"USSS Officer\",\"salary\":3000},{\"name\":\"Assiastant Secretary\",\"salary\":3000},{\"name\":\"Senior Lawyer\",\"salary\":3300},{\"name\":\"USSS Agent\",\"salary\":3250},{\"name\":\"EVENT Manager\",\"salary\":3000},{\"name\":\"HR Manager\",\"salary\":3500},{\"name\":\"USSS Secret Agent\",\"salary\":3500},{\"name\":\"Dep.Head of the Department\",\"salary\":4250},{\"name\":\"Head of the Department\",\"salary\":4500},{\"name\":\"Attorney\",\"salary\":3800},{\"name\":\"Judge\",\"salary\":4000},{\"name\":\"Mayor\",\"salary\":4000},{\"name\":\"Chief of Staff\",\"salary\":3800},{\"name\":\"Dep.Dir. of the USSS\",\"salary\":3800},{\"name\":\"Director of the USSS\",\"salary\":4200},{\"name\":\"Chief Justice\",\"salary\":4300},{\"name\":\"Dep. Minister\",\"salary\":4400},{\"name\":\"Minister\",\"salary\":4500},{\"name\":\"Attorney General\",\"salary\":4500},{\"name\":\"Counsel to the Governor\",\"salary\":4600},{\"name\":\"Vice Governor\",\"salary\":4800},{\"name\":\"Governor\",\"salary\":5000}]'),
(2, 2, 'LSPD', 'Department LSPD', 'LSPD', 1, 1, 0, 0, 0, '#77aaff', 0, '{}', '{\"x\": 479.24, \"y\": -997.16, \"z\": 23.31, \"h\": 83}', '{\"drawable\": 68, \"texture\": 2}', '{\"drawable\": 58, \"texture\": 2}', '{}', '{}', 'PoliceArmor', '{}', '[{\"name\":\"Cadet PA\",\"salary\":1500},{\"name\":\"Police Officier I\",\"salary\":2000},{\"name\":\"Police Officier II\",\"salary\":2250},{\"name\":\"Police Officier III\",\"salary\":2500},{\"name\":\"Police Officier III+1\",\"salary\":3000},{\"name\":\"Sergeant I\",\"salary\":3500},{\"name\":\"Sergeant II\",\"salary\":3800},{\"name\":\"Lieutenant I\",\"salary\":4000},{\"name\":\"Captain I\",\"salary\":4200},{\"name\":\"Captain II\",\"salary\":4400},{\"name\":\"Commander\",\"salary\":4600},{\"name\":\"Assistant Chief of Police\",\"salary\":4800},{\"name\":\"Chief of Police\",\"salary\":5000}]'),
(3, 3, 'FIB', 'Department FIB', 'fib', 1, 1, 0, 0, 0, '#42bfff', 0, '{}', '{\"x\": 2487.22, \"y\": -415.19, \"z\": 100.36, \"h\": 281}', '{\"drawable\": 22, \"texture\": 9}', '{\"drawable\": 20, \"texture\": 9}', '{}', '{}', 'FibArmor', '{}', '[{\"name\":\"Trainee FIB\",\"salary\":3000},{\"name\":\"Junior Agent\",\"salary\":3250},{\"name\":\"Special Agent\",\"salary\":3500},{\"name\":\"Senior Agent\",\"salary\":3800},{\"name\":\"Free Agent\",\"salary\":4000},{\"name\":\"Deputy of Department\",\"salary\":5000},{\"name\":\"Head of Department\",\"salary\":5500},{\"name\":\"Inspector FIB\",\"salary\":6600},{\"name\":\"Assistant Director\",\"salary\":6800},{\"name\":\"Deputy Director\",\"salary\":6800},{\"name\":\"Director FIB\",\"salary\":7000}]'),
(4, 4, 'Army', 'Army', 'Army', 1, 0, 1, 0, 0, '#4f7942', 0, '{}', '{\"x\": -2342.48, \"y\": 3224.74, \"z\": 29.22, \"h\": 136}', '{\"drawable\": 68, \"texture\": 0}', '{\"drawable\": 58, \"texture\": 0}', '{}', '{}', 'ArmyArmor', '{}', '[{\"name\": \"Private\", \"salary\":1000},{\"name\": \"Private Second Class\", \"salary\":1500},{\"name\": \"Private First Class\", \"salary\":2000},{\"name\": \"Specialist\", \"salary\":2250},{\"name\": \"Corporal\", \"salary\":2500},{\"name\": \"Sergeant\", \"salary\":2700},{\"name\": \"Staff Sergeant\", \"salary\":2800},{\"name\": \"Master Sergeant\", \"salary\":3000},{\"name\": \"Sergeant Major\", \"salary\":3200},{\"name\": \"Warrant Officer\", \"salary\":3400},{\"name\": \"Chief Warrant Officer\", \"salary\":3600},{\"name\": \"Chief Warrant Officer\", \"salary\":3800},{\"name\": \"Lieutenant\", \"salary\":4000},{\"name\": \"Lieutenant Colonel\", \"salary\":4500},{\"name\": \"Colonel\", \"salary\":5000}]'),
(5, 5, 'Weazel News', 'News Agency', 'LifeInvader', 1, 0, 0, 0, 0, '#b41b1b', 0, '{}', '{\"x\": -578.08, \"y\": -937.52, \"z\": 28.18, \"h\": 47}', '{\"drawable\": 68, \"texture\": 0}', '{\"drawable\": 58, \"texture\": 0}', '{}', '{}', 'Weazel', '{}', '[{\"name\": \"Promoter\", \"salary\":1300},{\"name\": \"Trainee\", \"salary\":1700},{\"name\": \"Editor\", \"salary\":2100},{\"name\": \"Radio Host\", \"salary\":2600},{\"name\": \"Event Manager\", \"salary\":3100},{\"name\": \"Operator\", \"salary\":3600},{\"name\": \"Journalist\", \"salary\":3800},{\"name\": \"Chief Editor\", \"salary\":4000},{\"name\": \"Manager\", \"salary\":4200},{\"name\": \"Dep.Head of the Department\", \"salary\":4400},{\"name\": \"Head of the Department\", \"salary\":4600},{\"name\": \"Dep.Director\", \"salary\":4800},{\"name\": \"Director\", \"salary\":5000}]'),
(6, 7, 'Sheriffs Department', 'Sheriff Department', 'Sheriff', 1, 1, 0, 0, 0, '#954e11', 0, '{}', '{\"x\": -436.02, \"y\": 6008.00, \"z\": 31.72, \"h\": 30}', '{\"drawable\": 68, \"texture\": 4}', '{\"drawable\": 58, \"texture\": 4}', '{}', '{}', 'SheriffArmor', '{}', '[{\"name\": \"Deputy Sheriff Treinee\", \"salary\":1500},{\"name\": \"Deputy Sheriff\", \"salary\":2000},{\"name\": \"Corporal\", \"salary\":2500},{\"name\": \"Sergeant\", \"salary\":3000},{\"name\": \"Lieutenant\", \"salary\":3500},{\"name\": \"Senior-Lieutenant\", \"salary\":3600},{\"name\": \"Captain\", \"salary\":3800},{\"name\": \"Captain\", \"salary\":4000},{\"name\": \"Commander\", \"salary\":4200},{\"name\": \"Division Chief\", \"salary\":4400},{\"name\": \"Assistant Sheriff\", \"salary\":4600},{\"name\": \"Undersheriff\", \"salary\":4800},{\"name\": \"Sheriff\", \"salary\":5000}]'),
(7, 16, 'EMS', 'Department hospitals', 'EMS', 1, 0, 0, 0, 0, '#ff0000', 0, '{}', '{\"x\": -436.30, \"y\": -348.54, \"z\": 34.50, \"h\": 29}', '{\"drawable\": 68, \"texture\": 4}', '{\"drawable\": 58, \"texture\": 4}', '{}', '{}', 'Ems', '{}', '[{\"name\":\"Trainee\",\"salary\":1500},{\"name\":\"Intern\",\"salary\":2000},{\"name\":\"Ordinator\",\"salary\":2500},{\"name\":\"Paramedic\",\"salary\":3000},{\"name\":\"Jr.Specialist\",\"salary\":3200},{\"name\":\"Senior Specialist\",\"salary\":3400},{\"name\":\"Chief Specialist\",\"salary\":3600},{\"name\":\"Doctors Assistant\",\"salary\":3800},{\"name\":\"Doctor\",\"salary\":4000},{\"name\":\"Senior Doctor\",\"salary\":4200},{\"name\":\"Dep.Head of Department\",\"salary\":4400},{\"name\":\"Head of the Department\",\"salary\":4600},{\"name\":\"Dep.Chief Physician\",\"salary\":4800},{\"name\":\"Chief Physician\",\"salary\":5000}]'),
(8, 18, 'Ballas', 'Ballas', 'Ballas', 0, 0, 0, 0, 1, '#CD42FF', 7, '{}', '{\"x\": 112.14, \"y\": -1967.31, \"z\": 21.32, \"h\": 353}', '{\"drawable\": 22, \"texture\": 2}', '{\"drawable\": 20, \"texture\": 2}', '{}', '{}', 'PurpleArmor', '{}', '[{\"name\": \"Blade\", \"salary\":400},{\"name\": \"Buster\", \"salary\":400},{\"name\": \"pBuster\", \"salary\":400},{\"name\": \"gunBrogh\", \"salary\":400},{\"name\": \"upBrogh\", \"salary\":400},{\"name\": \"Gangster\", \"salary\":400},{\"name\": \"Federal block\", \"salary\":400},{\"name\": \"Foulkes\", \"salary\":400},{\"name\": \"Rich Nig\", \"salary\":400},{\"name\": \"Big Gangster\", \"salary\":400}]'),
(9, 19, 'Families', 'Families', 'Families', 0, 0, 0, 0, 1, '#41AB5D', 25, '{}', '{\"x\": -30.27, \"y\": -1397.84, \"z\": 29.51, \"h\": 323}', '{\"drawable\": 22, \"texture\": 0}', '{\"drawable\": 20, \"texture\": 0}', '{}', '{}', 'GreenArmor', '{}', '[{\"name\":\"Beginner\",\"salary\":400},{\"name\":\"Youngsta\",\"salary\":400},{\"name\":\"Killa\",\"salary\":400},{\"name\":\"Wang G\",\"salary\":400},{\"name\":\"Shooter\",\"salary\":400},{\"name\":\"Big Brother\",\"salary\":400},{\"name\":\"High\",\"salary\":400},{\"name\":\"The King\",\"salary\":400},{\"name\":\"Deputy Boss\",\"salary\":400},{\"name\":\"Mad Dog\",\"salary\":400}]'),
(10, 20, 'Marabunta Grande', 'Marabunta Grande', 'mara', 0, 0, 0, 0, 1, '#49A2E6', 3, '{}', '{\"x\": 447.77, \"y\": -1313.57, \"z\": 29.27, \"h\": 308}', '{\"drawable\": 22, \"texture\": 5}', '{\"drawable\": 20, \"texture\": 5}', '{}', '{}', 'BlueArmor', '{}', '[{\"name\": \"Novato\", \"salary\":400},{\"name\": \"Experimentado\", \"salary\":400},{\"name\": \"Maton\", \"salary\":400},{\"name\": \"El asesino\", \"salary\":400},{\"name\": \"Viendo\", \"salary\":400},{\"name\": \"Trusted\", \"salary\":400},{\"name\": \"Cerrar\", \"salary\":400},{\"name\": \"Mano izquierda\", \"salary\":400},{\"name\": \"Mano derecha\", \"salary\":400},{\"name\": \"Capitulo\", \"salary\":400}]'),
(11, 21, 'Bloods', 'Bloods', 'Bloods', 0, 0, 0, 0, 1, '#FF0000', 59, '{}', '{\"x\": -491.94, \"y\": -1724.18, \"z\": 19.51, \"h\": 277}', '{\"drawable\": 22, \"texture\": 4}', '{\"drawable\": 20, \"texture\": 4}', '{}', '{}', 'RedArmor', '{}', '[{\"name\": \"Boy Blood.\", \"salary\":400},{\"name\": \"Young Blood\", \"salary\":400},{\"name\": \"Mature Blood\", \"salary\":400},{\"name\": \"Gangster Blood\", \"salary\":400},{\"name\": \"Killa Blood\", \"salary\":400},{\"name\": \"Old Blood\", \"salary\":400},{\"name\": \"Boss Gangster Blood\", \"salary\":400},{\"name\": \"Looker Blood\", \"salary\":400},{\"name\": \"Big Boss Blood\", \"salary\":400},{\"name\": \"King of Blood\", \"salary\":400}]'),
(12, 22, 'Vagos', 'Vagos', 'Vagos', 0, 0, 0, 0, 1, '#FFFF00', 5, '{}', '{\"x\": 484.01, \"y\": -1951.13, \"z\": 24.72, \"h\": 309}', '{\"drawable\": 22, \"texture\": 1}', '{\"drawable\": 20, \"texture\": 1}', '{}', '{}', 'YellowArmor', '{}', '[{\"name\": \"Novito\", \"salary\":400},{\"name\": \"Ordinario\", \"salary\":400},{\"name\": \"Configuracion regional\", \"salary\":400},{\"name\": \"Verifikado\", \"salary\":400},{\"name\": \"Bandito\", \"salary\":400},{\"name\": \"V. E. G\", \"salary\":400},{\"name\": \"Assessino\", \"salary\":400},{\"name\": \"Lider V. E. G.\", \"salary\":400},{\"name\": \"Padrino\", \"salary\":400},{\"name\": \"Padre\", \"salary\":400}]'),
(13, 23, 'Yakuza', 'Yakuza', 'Yakuza', 0, 0, 0, 1, 0, '#41AB5D', 25, '{}', '{\"x\": -355.71, \"y\": 207.21, \"z\": 88.57, \"h\": 259}', '{\"drawable\": 22, \"texture\": 0}', '{\"drawable\": 20, \"texture\": 0}', '{}', '{}', 'YakuzaArmor', '{}', '[{\"name\": \"Iangy-Rodo\", \"salary\":400},{\"name\": \"Iangy-Rodo Sha\", \"salary\":400},{\"name\": \"Shatei\", \"salary\":400},{\"name\": \"Kie Dai\", \"salary\":400},{\"name\": \"Siatei Gasira\", \"salary\":400},{\"name\": \"Singin\", \"salary\":400},{\"name\": \"Kaikei\", \"salary\":400},{\"name\": \"Vaka Gasira\", \"salary\":400},{\"name\": \"Saiko Komon\", \"salary\":400},{\"name\": \"Oyabun\", \"salary\":400}]'),
(14, 24, 'Russian', 'Russian', 'Russian', 0, 0, 0, 1, 0, '#41AB5D', 25, '{}', '{\"x\": -1524.51, \"y\": 842.90, \"z\": 181.60, \"h\": 256}', '{\"drawable\": 22, \"texture\": 0}', '{\"drawable\": 20, \"texture\": 0}', '{}', '{}', 'RMArmor', '{}', '[{\"name\": \"Shnyr\", \"salary\":400},{\"name\": \"Hooligan\", \"salary\":400},{\"name\": \"Fraer\", \"salary\":400},{\"name\": \"Croil\", \"salary\":400},{\"name\": \"Baryga\", \"salary\":400},{\"name\": \"thieves\", \"salary\":400},{\"name\": \"Authority\", \"salary\":400},{\"name\": \"Watching\", \"salary\":400},{\"name\": \"PoloZhenets\", \"salary\":400},{\"name\": \"Thief in law\", \"salary\":400}]'),
(15, 25, 'La Cosa Nostra', 'La Cosa Nostra', 'La Cosa Nostra', 0, 0, 0, 1, 0, '#41AB5D', 25, '{}', '{\"x\": 1400.91, \"y\": 1144.58, \"z\": 114.33, \"h\": 57}', '{\"drawable\": 22, \"texture\": 0}', '{\"drawable\": 20, \"texture\": 0}', '{}', '{}', 'LCNArmor', '{}', '[{\"name\": \"Novizio\", \"salary\":400},{\"name\": \"Testato\", \"salary\":400},{\"name\": \"Associato\", \"salary\":400},{\"name\": \"Combattente\", \"salary\":400},{\"name\": \"Soldato\", \"salary\":400},{\"name\": \"Confidente\", \"salary\":400},{\"name\": \"Capo\", \"salary\":400},{\"name\": \"Strada Boss\", \"salary\":400},{\"name\": \"onsigliere\", \"salary\":400},{\"name\": \"Don\", \"salary\":400}]');

-- --------------------------------------------------------

--
-- Table structure for table `fraction_chest_entity`
--

CREATE TABLE `fraction_chest_entity` (
  `id` int(11) NOT NULL,
  `name` varchar(1024) NOT NULL,
  `prefix` varchar(1024) NOT NULL,
  `pos_x` float NOT NULL,
  `pos_y` float NOT NULL,
  `pos_z` float NOT NULL,
  `pos_d` int(11) NOT NULL,
  `fraction` int(11) NOT NULL,
  `family` int(11) NOT NULL,
  `closed` int(11) NOT NULL DEFAULT 0,
  `size` int(11) NOT NULL DEFAULT 1000,
  `items_data` varchar(4096) NOT NULL DEFAULT '[]',
  `limits_data` varchar(4096) NOT NULL DEFAULT '[]',
  `logs` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `fraction_chest_entity`
--

INSERT INTO `fraction_chest_entity` (`id`, `name`, `prefix`, `pos_x`, `pos_y`, `pos_z`, `pos_d`, `fraction`, `family`, `closed`, `size`, `items_data`, `limits_data`, `logs`) VALUES
(2, 'VAGOS', 'VAG', 507.68, -1967.53, 23.8996, 0, 22, 0, 0, 1500000, '[]', '[[1,0,0],[2,0,0],[3,0,0],[4,0,0],[5,0,0],[6,0,0],[7,0,0],[8,0,0],[9,0,0],[10,0,0]]', '[]'),
(4, 'MARA', 'MR', 502.359, -1339.4, 28.331, 0, 20, 0, 0, 1500000, '[]', '[[1,0,0],[2,0,0],[3,0,0],[4,0,0],[5,0,0],[6,0,0],[7,0,0],[8,0,0],[9,0,0],[10,0,0]]', '[]'),
(6, 'LSPD', 'LSPD', 469.817, -1009.96, 27.1085, 0, 2, 0, 0, 5000000, '[[500,13,2],[151,3,12],[155,9,12],[902,8,13],[908,10,13],[533,8,12],[804,6,13],[899,8,13],[57,10,13],[852,9,13],[904,10,13],[910,9,13],[960,99,13],[849,4,13],[150,9,13]]', '[[1,0,0],[2,0,0],[3,0,0],[4,0,0],[5,0,0],[6,0,0],[7,0,0],[8,0,0],[9,0,0],[10,0,0],[11,1000,1000],[12,999,998],[13,1000,1000]]', '[]'),
(7, 'Point of unloading of goods', 'FIB', 2521.86, -456.803, 92.0129, 0, 3, 0, 1, 5000000, '[[500,4,11]]', '[[1,0,0],[2,0,0],[3,0,0],[4,0,0],[5,0,0],[6,0,0],[7,0,0],[8,0,0],[9,0,0],[10,0,0],[11,0,0]]', '[]'),
(8, 'SANG', 'SANG', -2163.33, 3303.47, 31.8303, 0, 4, 0, 0, 5000000, '[]', '[[1,0,0],[2,0,0],[3,0,0],[4,0,0],[5,0,0],[6,0,0],[7,0,0],[8,0,0],[9,0,0],[10,0,0],[11,0,0],[12,0,0],[13,0,0],[14,0,0],[15,0,0]]', '[]'),
(9, 'EMS', 'EMS', -465.515, -291.417, 34.7656, 0, 16, 0, 0, 2500000, '[[906,999,14],[908,999,14],[910,1000,14],[905,1000,14]]', '[[1,0,0],[2,0,0],[3,0,0],[4,0,0],[5,0,0],[6,0,0],[7,0,0],[8,0,0],[9,0,0],[10,0,0],[11,0,0],[12,0,0],[13,0,0],[14,0,0]]', '[]'),
(10, 'MARA', 'MR', 456.99, -1323.07, 28.2876, 0, 20, 0, 0, 1500000, '[]', '[[1,0,0],[2,0,0],[3,0,0],[4,0,0],[5,0,0],[6,0,0],[7,0,0],[8,0,0],[9,0,0],[10,0,0]]', '[]'),
(11, 'GOV', 'GOV', -559.629, -204.982, 37.3993, 0, 1, 0, 0, 1500000, '[]', '[[1,0,0],[2,0,0],[3,0,0],[4,0,0],[5,0,0],[6,0,0],[7,0,0],[8,0,0],[9,0,0],[10,0,0],[11,0,0],[12,0,0],[13,0,0],[14,0,0],[15,0,0],[16,0,0],[17,0,0],[18,0,0],[19,0,0],[20,0,0],[21,0,0],[22,0,0],[23,0,0],[24,0,0],[25,0,0],[26,0,0],[27,0,0]]', '[]'),
(12, 'RUSSIA', 'RUS', -1503.75, 839.015, 180.616, 0, 24, 0, 0, 1500000, '[]', '[[1,0,0],[2,0,0],[3,0,0],[4,0,0],[5,0,0],[6,0,0],[7,0,0],[8,0,0],[9,0,0],[10,0,0]]', '[]'),
(13, 'LCN', 'LCN', 1403.02, 1153.41, 113.354, 0, 25, 0, 0, 1500000, '[]', '[[1,0,0],[2,0,0],[3,0,0],[4,0,0],[5,0,0],[6,0,0],[7,0,0],[8,0,0],[9,0,0],[10,0,0]]', '[]'),
(16, 'FIB', 'FIB', 2507.82, -332.798, 100.913, 0, 3, 0, 0, 1500000, '[]', '[[1,0,0],[2,0,0],[3,0,0],[4,0,0],[5,0,0],[6,0,0],[7,0,0],[8,0,0],[9,0,0],[10,0,0],[11,0,0]]', '[]'),
(17, 'Warehouse Yakuza', 'YA', -354.024, 193.133, 94.2131, 0, 23, 0, 0, 1500000, '[]', '[[1,0,0],[2,0,0],[3,0,0],[4,0,0],[5,0,0],[6,0,0],[7,0,0],[8,0,0],[9,0,0],[10,0,0]]', '[]'),
(19, 'Weazel News', 'WN', -562.808, -934.861, 22.8923, 0, 5, 0, 0, 1500000, '[]', '[[1,0,0],[2,0,0],[3,0,0],[4,0,0],[5,0,0],[6,0,0],[7,0,0],[8,0,0],[9,0,0],[10,0,0],[11,0,0],[12,0,0],[13,0,0]]', '[]'),
(20, 'ARMY', 'ARMY', -2344.34, 3217.73, 28.2448, 0, 4, 0, 0, 10000000, '[[533,10,15],[571,10,15],[531,10,15],[502,10,15],[526,0,15],[529,0,15],[538,0,15],[541,10,15],[545,10,15],[548,0,15],[550,10,15],[151,10,15],[153,10,15],[152,10,15],[154,10,15],[155,10,15],[852,10,15],[804,10,15],[899,10,15],[902,10,15],[908,10,15],[907,10,15],[910,10,15],[960,11,14]]', '[[1,0,0],[2,0,0],[3,0,0],[4,0,0],[5,0,0],[6,0,0],[7,0,0],[8,0,0],[9,0,0],[10,0,0],[11,0,0],[12,0,0],[13,0,0],[14,0,0],[15,0,5]]', '[]'),
(21, 'FIB', 'FIB', 2528.53, -338.21, 100.913, 0, 3, 0, 0, 1500000, '[]', '[[1,0,0],[2,0,0],[3,0,0],[4,0,0],[5,0,0],[6,0,0],[7,0,0],[8,0,0],[9,0,0],[10,0,0],[11,0,0]]', '[]'),
(22, 'BCSD', 'BCSD', -437.234, 5997.66, 30.7361, 0, 7, 0, 0, 2500000, '[[960,14,13]]', '[[1,0,0],[2,0,0],[3,0,0],[4,0,0],[5,0,0],[6,0,0],[7,0,0],[8,0,0],[9,0,0],[10,0,0],[11,0,0],[12,0,0],[13,0,0]]', '[]'),
(23, 'BCSD SANDY', 'BCSD', 1842.01, 3691.47, 33.2871, 0, 7, 0, 0, 1500000, '[]', '[[1,0,0],[2,0,0],[3,0,0],[4,0,0],[5,0,0],[6,0,0],[7,0,0],[8,0,0],[9,0,0],[10,0,0],[11,0,0],[12,0,0],[13,0,0]]', '[]'),
(24, 'FAM', 'FAM', -23.9094, -1410.97, 28.5282, 0, 19, 0, 0, 1500000, '[[500,5,10],[960,99,10]]', '[[1,0,0],[2,0,0],[3,0,0],[4,0,0],[5,0,0],[6,0,0],[7,0,0],[8,0,0],[9,0,0],[10,0,0]]', '[]'),
(25, 'BALLAS', 'BL', 116.943, -1949.72, 19.7716, 0, 18, 0, 0, 1500000, '[[960,98,10]]', '[[1,0,0],[2,0,0],[3,0,0],[4,0,0],[5,0,0],[6,0,0],[7,0,0],[8,0,0],[9,0,0],[10,0,0]]', '[]'),
(26, 'SAHP', 'SAHP', 1548.38, 842.352, 76.6758, 0, 7, 0, 0, 2500000, '[]', '[[1,0,0],[2,0,0],[3,0,0],[4,0,0],[5,0,0],[6,0,0],[7,0,0],[8,0,0],[9,0,0],[10,0,0],[11,0,0],[12,0,0],[13,0,0]]', '[]');

-- --------------------------------------------------------

--
-- Table structure for table `fraction_chest_order_entity`
--

CREATE TABLE `fraction_chest_order_entity` (
  `id` int(11) NOT NULL,
  `fraction` int(11) NOT NULL,
  `familyType` int(11) DEFAULT NULL,
  `x` float NOT NULL,
  `y` float NOT NULL,
  `z` float NOT NULL,
  `d` int(11) NOT NULL,
  `closed` int(11) NOT NULL DEFAULT 0,
  `items_data` varchar(4096) NOT NULL DEFAULT '[]'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `fraction_chest_order_entity`
--

INSERT INTO `fraction_chest_order_entity` (`id`, `fraction`, `familyType`, `x`, `y`, `z`, `d`, `closed`, `items_data`) VALUES

(11, 16, NULL, -1105.33, -2043.27, 12.3915, 0, 0, '[[906,2000,125,1000,2000,1000],[908,2500,50,1000,2000,1000],[910,2000,50,1000,2000,1000],[905,2000,100,1000,2000,1000]]');

-- --------------------------------------------------------

--
-- Table structure for table `fraction_garage_entity`
--

CREATE TABLE `fraction_garage_entity` (
  `id` int(11) NOT NULL,
  `name` varchar(1024) NOT NULL,
  `prefix` varchar(1024) DEFAULT NULL,
  `x` float NOT NULL,
  `y` float NOT NULL,
  `z` float NOT NULL,
  `d` int(11) NOT NULL,
  `h` int(11) NOT NULL,
  `fraction` int(11) NOT NULL,
  `closed` int(11) NOT NULL DEFAULT 0,
  `cars_data` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `fraction_garage_entity`
--

INSERT INTO `fraction_garage_entity` (`id`, `name`, `prefix`, `x`, `y`, `z`, `d`, `h`, `fraction`, `closed`, `cars_data`) VALUES

-- --------------------------------------------------------

--
-- Table structure for table `furniture_entity`
--

CREATE TABLE `furniture_entity` (
  `id` int(11) NOT NULL,
  `cfgId` int(11) NOT NULL,
  `houseId` int(11) NOT NULL,
  `pos` varchar(255) DEFAULT NULL,
  `rot` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- Table structure for table `gang_war_entity`
--

CREATE TABLE `gang_war_entity` (
  `id` int(11) NOT NULL,
  `zone` int(11) NOT NULL DEFAULT 0,
  `owner` int(11) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `gang_war_entity`
--

INSERT INTO `gang_war_entity` (`id`, `zone`, `owner`) VALUES


-- --------------------------------------------------------

--
-- Table structure for table `house_entity`
--

CREATE TABLE `house_entity` (
  `id` int(11) NOT NULL,
  `name` varchar(200) NOT NULL,
  `x` float NOT NULL DEFAULT 0,
  `y` float NOT NULL DEFAULT 0,
  `z` float NOT NULL DEFAULT 0,
  `h` int(11) NOT NULL DEFAULT 0,
  `d` int(11) NOT NULL DEFAULT 0,
  `interrior` int(11) NOT NULL DEFAULT 0,
  `car_x` float NOT NULL DEFAULT 0,
  `car_y` float NOT NULL DEFAULT 0,
  `car_z` float NOT NULL DEFAULT 0,
  `car_h` int(11) NOT NULL DEFAULT 0,
  `car_d` int(11) NOT NULL DEFAULT 0,
  `car_interrior` int(11) NOT NULL DEFAULT 0,
  `forFamily` int(11) NOT NULL DEFAULT 0,
  `forTp` int(11) NOT NULL DEFAULT 0,
  `residents_list` varchar(500) NOT NULL DEFAULT '[]',
  `tax` int(11) NOT NULL DEFAULT 0,
  `price` int(11) NOT NULL DEFAULT 0,
  `stock` int(11) NOT NULL DEFAULT 0,
  `key` int(11) NOT NULL DEFAULT 0,
  `opened` int(11) NOT NULL DEFAULT 0,
  `air_x` float NOT NULL DEFAULT 0,
  `air_y` float NOT NULL DEFAULT 0,
  `air_z` float NOT NULL DEFAULT 0,
  `air_h` int(11) NOT NULL DEFAULT 0,
  `air_d` int(11) NOT NULL DEFAULT 0,
  `haveChest` int(11) NOT NULL DEFAULT 0,
  `haveChestLevel` int(11) NOT NULL DEFAULT 0,
  `haveMoneyChest` int(11) NOT NULL DEFAULT 0,
  `moneyChestData` int(11) NOT NULL DEFAULT 0,
  `miningDataParams` varchar(255) DEFAULT NULL,
  `agencyTime` int(11) NOT NULL DEFAULT 0,
  `userId` int(11) DEFAULT NULL,
  `familyId` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `house_entity`
--

INSERT INTO `house_entity` (`id`, `name`, `x`, `y`, `z`, `h`, `d`, `interrior`, `car_x`, `car_y`, `car_z`, `car_h`, `car_d`, `car_interrior`, `forFamily`, `forTp`, `residents_list`, `tax`, `price`, `stock`, `key`, `opened`, `air_x`, `air_y`, `air_z`, `air_h`, `air_d`, `haveChest`, `haveChestLevel`, `haveMoneyChest`, `moneyChestData`, `miningDataParams`, `agencyTime`, `userId`, `familyId`) VALUES

INSERT INTO `house_entity` (`id`, `name`, `x`, `y`, `z`, `h`, `d`, `interrior`, `car_x`, `car_y`, `car_z`, `car_h`, `car_d`, `car_interrior`, `forFamily`, `forTp`, `residents_list`, `tax`, `price`, `stock`, `key`, `opened`, `air_x`, `air_y`, `air_z`, `air_h`, `air_d`, `haveChest`, `haveChestLevel`, `haveMoneyChest`, `moneyChestData`, `miningDataParams`, `agencyTime`, `userId`, `familyId`) VALUES

INSERT INTO `house_entity` (`id`, `name`, `x`, `y`, `z`, `h`, `d`, `interrior`, `car_x`, `car_y`, `car_z`, `car_h`, `car_d`, `car_interrior`, `forFamily`, `forTp`, `residents_list`, `tax`, `price`, `stock`, `key`, `opened`, `air_x`, `air_y`, `air_z`, `air_h`, `air_d`, `haveChest`, `haveChestLevel`, `haveMoneyChest`, `moneyChestData`, `miningDataParams`, `agencyTime`, `userId`, `familyId`) VALUES
-- --------------------------------------------------------

--
-- Table structure for table `island_battle_entity`
--

CREATE TABLE `island_battle_entity` (
  `id` int(11) NOT NULL,
  `fractionId` int(11) NOT NULL,
  `time` int(11) NOT NULL,
  `lastPayment` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- Table structure for table `item_entity`
--

CREATE TABLE `item_entity` (
  `id` int(11) NOT NULL,
  `item_id` int(11) NOT NULL,
  `owner_type` int(11) NOT NULL DEFAULT 0,
  `owner_id` int(11) NOT NULL DEFAULT 0,
  `count` int(11) NOT NULL DEFAULT 1,
  `advancedNumber` int(11) NOT NULL DEFAULT 0,
  `advancedString` varchar(1024) NOT NULL DEFAULT '',
  `serial` varchar(1024) NOT NULL DEFAULT '',
  `extra` varchar(1024) DEFAULT NULL,
  `create` int(11) NOT NULL DEFAULT 0,
  `createdAt` timestamp(6) NOT NULL DEFAULT current_timestamp(6),
  `updatedAt` timestamp(6) NOT NULL DEFAULT current_timestamp(6) ON UPDATE current_timestamp(6),
  `temp` int(11) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `item_entity`
--

INSERT INTO `item_entity` (`id`, `item_id`, `owner_type`, `owner_id`, `count`, `advancedNumber`, `advancedString`, `serial`, `extra`, `create`, `createdAt`, `updatedAt`, `temp`) VALUES

-- --------------------------------------------------------

--
-- Table structure for table `job_dress_entity`
--

CREATE TABLE `job_dress_entity` (
  `id` int(11) NOT NULL,
  `name` varchar(120) NOT NULL,
  `x` float NOT NULL,
  `y` float NOT NULL,
  `z` float NOT NULL,
  `d` int(11) NOT NULL,
  `fraction` int(11) NOT NULL,
  `job` varchar(255) NOT NULL,
  `family` int(11) DEFAULT NULL,
  `dressItems` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `job_dress_entity`
--

INSERT INTO `job_dress_entity` (`id`, `name`, `x`, `y`, `z`, `d`, `fraction`, `job`, `family`, `dressItems`) VALUES
(2, 'FIB Wardobe', 2517.59, -341.556, 100.893, 0, 3, '', NULL, '[{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,0,0],[1,0,0],[6,1,2],[4,24,0],[3,0,0],[8,57,0],[11,311,0]],\"name\":\"Trainee FIB\",\"male\":true,\"rank\":1,\"id\":1709311446937},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,128,0],[1,0,0],[6,1,2],[4,24,0],[3,1,0],[8,150,0],[11,31,0]],\"name\":\"Agent\",\"male\":true,\"rank\":1,\"id\":1709311853823},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,3,0],[1,0,0],[6,1,2],[4,24,0],[3,88,1],[8,101,0],[11,36,0]],\"name\":\"Special Agent\",\"male\":true,\"rank\":1,\"id\":1709384309970},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,119,0],[7,0,0],[1,56,1],[6,62,4],[4,31,2],[3,17,0],[8,49,0],[11,220,4]],\"name\":\"SWAT FIB\",\"male\":true,\"rank\":1,\"id\":1709384691828},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,0,0],[1,0,0],[6,60,10],[4,34,0],[3,9,0],[8,2,0],[11,192,11]],\"name\":\"Trainee FIB\",\"male\":false,\"rank\":1,\"id\":1709385658280},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,95,0],[1,0,0],[6,0,0],[4,37,0],[3,9,0],[8,38,0],[11,64,1]],\"name\":\"Agent\",\"male\":false,\"rank\":1,\"id\":1709385831568},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,3,0],[1,0,0],[6,27,0],[4,27,1],[3,6,0],[8,47,0],[11,168,0]],\"name\":\"Special Agent\",\"male\":false,\"rank\":1,\"id\":1709385952226},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,118,0],[7,0,0],[1,56,1],[6,65,4],[4,30,2],[3,18,0],[8,2,0],[11,230,4]],\"name\":\"SWAT FIB\",\"male\":false,\"rank\":1,\"id\":1709386205376}]'),
(5, 'LSPD Wardobe', 481.295, -995.565, 22.3135, 0, 2, '', NULL, '[{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,8,0],[7,0,0],[1,0,0],[6,97,0],[4,35,0],[3,11,0],[8,57,0],[11,319,0]],\"name\":\"Cadet PA\",\"male\":true,\"rank\":1,\"id\":1696440557326},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,0,0],[100,-1,-1],[7,0,0],[1,0,0],[6,96,0],[4,126,0],[3,0,0],[8,56,1],[11,55,0]],\"name\":\"Officier I\",\"male\":true,\"rank\":2,\"id\":1696440657144},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,0,0],[100,8,0],[7,0,0],[1,0,1],[6,1,2],[4,24,0],[3,0,0],[8,49,0],[11,55,0]],\"name\":\"Officier II\",\"male\":true,\"rank\":2,\"id\":1696441601235},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,0,0],[100,8,0],[7,1,0],[1,0,0],[6,1,2],[4,28,0],[3,6,0],[8,87,0],[11,209,0]],\"name\":\"Detective I\",\"male\":true,\"rank\":2,\"id\":1700154422777},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,41,0],[100,150,0],[7,0,0],[1,56,1],[6,24,0],[4,31,0],[3,107,9],[8,57,0],[11,220,0]],\"name\":\"Special Group I\",\"male\":true,\"rank\":2,\"id\":1700155511692},{\"data\":[[107,-1,-1],[106,-1,-1],[102,4,0],[101,0,0],[100,111,1],[7,0,0],[1,56,1],[6,97,0],[4,92,19],[3,16,0],[8,57,0],[11,228,19]],\"name\":\"AIR Unit\",\"male\":true,\"rank\":2,\"id\":1700156360150},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,8,0],[7,1,0],[1,0,0],[6,1,2],[4,24,2],[3,4,0],[8,87,0],[11,193,1]],\"name\":\"Chief of Police I\",\"male\":true,\"rank\":12,\"id\":1700157749801},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,8,0],[7,1,0],[1,0,0],[6,1,2],[4,24,0],[3,4,0],[8,27,0],[11,29,0]],\"name\":\"Chief of Police II\",\"male\":true,\"rank\":12,\"id\":1700158156020},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,0,0],[1,0,0],[6,141,0],[4,34,0],[3,3,0],[8,2,0],[11,327,0]],\"name\":\"Cadet PA\",\"male\":false,\"rank\":1,\"id\":1700159895143},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,166,0],[1,0,0],[6,52,0],[4,34,0],[3,14,0],[8,35,0],[11,84,0]],\"name\":\"Officier I\",\"male\":false,\"rank\":2,\"id\":1700160266013},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,166,0],[1,0,0],[6,52,0],[4,34,0],[3,14,0],[8,35,0],[11,92,0]],\"name\":\"Officier II\",\"male\":false,\"rank\":2,\"id\":1700160630789},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,3,0],[1,0,0],[6,10,0],[4,112,0],[3,7,0],[8,101,0],[11,179,1]],\"name\":\"Detective\",\"male\":false,\"rank\":2,\"id\":1700161313768},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,43,0],[100,116,0],[7,0,0],[1,56,1],[6,51,0],[4,30,0],[3,117,9],[8,2,0],[11,230,0]],\"name\":\"Special Group I\",\"male\":false,\"rank\":2,\"id\":1700161717979},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,0,0],[1,0,0],[6,23,2],[4,37,5],[3,1,0],[8,64,0],[11,25,2]],\"name\":\"Chief of Police\",\"male\":false,\"rank\":12,\"id\":1700162078087}]'),
(9, 'Wardrobe ', -797.932, 328.256, 219.439, 92, 0, '', 3, '[{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,195,1],[7,0,0],[1,232,7],[6,49,0],[4,22,2],[3,15,0],[8,249,0],[11,746,0]],\"name\":\"Pelmeshka\",\"male\":false,\"rank\":1,\"id\":1696633759256}]'),
(11, 'Fomin', -782.174, 342.295, 186.114, 320, 0, '', 7, '[{\"data\":[[107,-1,-1],[106,-1,-1],[102,41,0],[101,-1,-1],[100,213,0],[7,0,0],[1,134,0],[6,213,0],[4,306,0],[3,17,0],[8,31,0],[11,758,0]],\"name\":\"fomin1\",\"male\":true,\"rank\":1,\"id\":1696663540590}]'),
(12, 'Army Wardobe', -2341.06, 3223.68, 28.2248, 0, 4, '', NULL, '[{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,0,0],[1,0,0],[6,35,0],[4,87,9],[3,11,0],[8,57,0],[11,222,9]],\"name\":\"Private (I)\",\"male\":true,\"rank\":1,\"id\":1700502285225},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,0,0],[1,0,0],[6,35,0],[4,87,9],[3,14,0],[8,57,0],[11,221,9]],\"name\":\"Private (II)\",\"male\":true,\"rank\":1,\"id\":1700502395359},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,39,1],[7,0,0],[1,0,0],[6,62,0],[4,87,9],[3,44,1],[8,57,0],[11,221,9]],\"name\":\"Security Group\",\"male\":true,\"rank\":1,\"id\":1700754814070},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,106,20],[7,0,0],[1,0,0],[6,62,4],[4,31,2],[3,17,0],[8,53,1],[11,220,4]],\"name\":\"MP (I)\",\"male\":true,\"rank\":1,\"id\":1700755691576},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,135,0],[7,0,0],[1,0,0],[6,62,4],[4,31,2],[3,12,0],[8,56,1],[11,220,4]],\"name\":\"MP (II)\",\"male\":true,\"rank\":1,\"id\":1700755833224},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,59,1],[7,0,0],[1,56,3],[6,62,0],[4,37,0],[3,44,1],[8,57,0],[11,98,0]],\"name\":\"Combat Group\",\"male\":true,\"rank\":1,\"id\":1700757251381},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,1,0],[1,0,0],[6,35,0],[4,87,9],[3,16,0],[8,57,0],[11,228,15]],\"name\":\"Air Unit (I)\",\"male\":true,\"rank\":1,\"id\":1700757485486},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,111,18],[7,1,0],[1,56,2],[6,35,0],[4,87,9],[3,16,0],[8,57,0],[11,228,15]],\"name\":\"Air Unit (II)\",\"male\":true,\"rank\":1,\"id\":1700757620571},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,106,25],[7,0,0],[1,0,0],[6,35,0],[4,37,0],[3,6,0],[8,77,1],[11,244,0]],\"name\":\"Army Officer\",\"male\":true,\"rank\":10,\"id\":1700757870687},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,113,7],[7,1,0],[1,0,0],[6,62,0],[4,87,6],[3,14,0],[8,96,2],[11,232,2]],\"name\":\"Colonel\",\"male\":true,\"rank\":1,\"id\":1700758312052},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,0,0],[1,0,0],[6,36,0],[4,90,9],[3,14,0],[8,2,0],[11,212,9]],\"name\":\"Private (I)\",\"male\":false,\"rank\":1,\"id\":1709305810173},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,0,0],[1,0,0],[6,36,0],[4,90,9],[3,9,0],[8,2,0],[11,231,9]],\"name\":\"Private (II)\",\"male\":false,\"rank\":1,\"id\":1709305993472},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,38,3],[7,0,0],[1,0,0],[6,36,0],[4,90,9],[3,9,0],[8,3,0],[11,231,9]],\"name\":\"Security Group\",\"male\":false,\"rank\":1,\"id\":1709306098412},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,134,0],[7,0,0],[1,0,0],[6,100,0],[4,90,2],[3,55,0],[8,2,0],[11,231,20]],\"name\":\"MP (I)\",\"male\":false,\"rank\":1,\"id\":1709306265963},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,52,0],[100,59,0],[7,2,0],[1,52,7],[6,36,0],[4,30,3],[3,54,0],[8,3,0],[11,488,0]],\"name\":\"Combat Group\",\"male\":false,\"rank\":1,\"id\":1709306525344},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,0,0],[1,0,0],[6,36,1],[4,30,4],[3,9,0],[8,2,0],[11,351,7]],\"name\":\"Army Officer\",\"male\":false,\"rank\":10,\"id\":1709306878749}]'),
(13, 'Desire FamQ', -167.288, 487.61, 132.844, 496, 0, '', 4, '[]'),
(14, 'GOV Wardobe', -548.172, -185.477, 46.8958, 0, 1, '', NULL, '[{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,0,0],[1,0,0],[6,6,2],[4,23,0],[3,0,0],[8,3,0],[11,27,0]],\"name\":\"Trainee\",\"male\":false,\"rank\":1,\"id\":1709307396919},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,0,0],[1,0,0],[6,6,2],[4,37,5],[3,9,0],[8,69,0],[11,58,5]],\"name\":\"Secretary\",\"male\":false,\"rank\":1,\"id\":1709308610485},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,0,0],[1,0,0],[6,1,3],[4,27,1],[3,9,0],[8,10,0],[11,130,0]],\"name\":\"Security\",\"male\":false,\"rank\":1,\"id\":1709308824300},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,0,0],[1,0,0],[6,0,2],[4,37,5],[3,7,0],[8,38,0],[11,35,5]],\"name\":\"Law\",\"male\":false,\"rank\":1,\"id\":1709308982610},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,0,0],[1,0,0],[6,1,3],[4,27,1],[3,9,0],[8,33,1],[11,329,2]],\"name\":\"Gov. Agent\",\"male\":false,\"rank\":1,\"id\":1709309226751},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,0,0],[1,0,0],[6,8,0],[4,24,5],[3,11,0],[8,57,0],[11,43,0]],\"name\":\"Trainee\",\"male\":true,\"rank\":1,\"id\":1709310077307},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,0,0],[1,0,0],[6,8,0],[4,24,5],[3,11,0],[8,50,0],[11,25,1]],\"name\":\"Secretary\",\"male\":true,\"rank\":1,\"id\":1709310209381},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,0,0],[1,0,0],[6,20,3],[4,24,5],[3,12,0],[8,31,0],[11,23,3]],\"name\":\"Law\",\"male\":true,\"rank\":1,\"id\":1709310254330},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,0,0],[1,0,0],[6,7,0],[4,24,5],[3,6,0],[8,18,0],[11,316,2]],\"name\":\"Security\",\"male\":true,\"rank\":1,\"id\":1709310429263},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,0,0],[1,0,0],[6,8,0],[4,24,5],[3,11,0],[8,18,1],[11,293,0]],\"name\":\"Gov. Agent\",\"male\":true,\"rank\":1,\"id\":1709310603307}]'),
(15, 'BCSD Wardobe', -452.768, 6014, 30.7164, 0, 7, '', NULL, '[{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,8,0],[7,0,0],[1,0,0],[6,97,0],[4,129,2],[3,11,0],[8,57,0],[11,319,3]],\"name\":\"Cadet SD\",\"male\":true,\"rank\":1,\"id\":1696440557326},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,0,0],[100,-1,-1],[7,0,0],[1,0,0],[6,97,0],[4,129,5],[3,0,0],[8,53,0],[11,183,0]],\"name\":\"Deputy Sheriff I\",\"male\":true,\"rank\":2,\"id\":1696440657144},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,0,0],[100,8,0],[7,0,0],[1,0,1],[6,1,2],[4,24,6],[3,12,0],[8,49,0],[11,166,0]],\"name\":\"Deputy Sheriff II\",\"male\":true,\"rank\":2,\"id\":1696441601235},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,0,0],[100,8,0],[7,1,0],[1,-1,0],[6,1,2],[4,24,6],[3,1,0],[8,53,1],[11,193,2]],\"name\":\"Detective I\",\"male\":true,\"rank\":2,\"id\":1700154422777},{\"data\":[[107,-1,-1],[106,-1,-1],[102,4,0],[101,0,0],[100,111,1],[7,0,0],[1,56,1],[6,97,0],[4,92,19],[3,16,0],[8,57,0],[11,228,19]],\"name\":\"AIR Unit\",\"male\":true,\"rank\":2,\"id\":1700156360150},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,8,0],[7,1,0],[1,0,0],[6,1,2],[4,24,6],[3,12,0],[8,27,2],[11,30,0]],\"name\":\"Sheriff\",\"male\":true,\"rank\":12,\"id\":1700157749801},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,0,0],[1,0,0],[6,60,10],[4,64,1],[3,3,0],[8,2,0],[11,327,4]],\"name\":\"Cadet SD\",\"male\":false,\"rank\":1,\"id\":1700159895143},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,0,0],[1,0,0],[6,60,10],[4,64,1],[3,14,0],[8,35,0],[11,85,1]],\"name\":\"Deputy Sheriff I\",\"male\":false,\"rank\":2,\"id\":1700160266013},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,3,0],[1,0,0],[6,60,10],[4,64,1],[3,14,0],[8,35,0],[11,195,2]],\"name\":\"Deputy Sheriff II\",\"male\":false,\"rank\":2,\"id\":1700160630789},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,3,0],[1,0,0],[6,10,0],[4,157,3],[3,7,0],[8,23,0],[11,279,7]],\"name\":\"Detective\",\"male\":false,\"rank\":2,\"id\":1700161313768},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,43,0],[100,116,1],[7,0,0],[1,56,1],[6,51,0],[4,30,1],[3,117,9],[8,2,0],[11,230,1]],\"name\":\"Special Group I\",\"male\":false,\"rank\":2,\"id\":1700161717979},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,0,0],[1,0,0],[6,19,2],[4,133,23],[3,7,0],[8,39,2],[11,24,2]],\"name\":\"Sheriff\",\"male\":false,\"rank\":12,\"id\":1700162078087},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,41,0],[100,150,1],[7,0,0],[1,56,1],[6,24,0],[4,31,1],[3,107,9],[8,57,0],[11,220,1]],\"name\":\"Special Group I\",\"male\":true,\"rank\":2,\"id\":1700476268448}]'),
(16, 'BCSD Wardobe', 1849.99, 3695.03, 33.2671, 0, 7, '', NULL, '[{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,8,0],[7,0,0],[1,0,0],[6,97,0],[4,129,2],[3,11,0],[8,57,0],[11,319,3]],\"name\":\"Cadet SD\",\"male\":true,\"rank\":1,\"id\":1696440557326},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,0,0],[100,-1,-1],[7,0,0],[1,0,0],[6,97,0],[4,129,5],[3,0,0],[8,53,0],[11,183,0]],\"name\":\"Deputy Sheriff I\",\"male\":true,\"rank\":2,\"id\":1696440657144},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,0,0],[100,8,0],[7,0,0],[1,0,1],[6,1,2],[4,24,6],[3,12,0],[8,49,0],[11,166,0]],\"name\":\"Deputy Sheriff II\",\"male\":true,\"rank\":2,\"id\":1696441601235},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,0,0],[100,8,0],[7,1,0],[1,-1,0],[6,1,2],[4,24,6],[3,1,0],[8,53,1],[11,193,2]],\"name\":\"Detective I\",\"male\":true,\"rank\":2,\"id\":1700154422777},{\"data\":[[107,-1,-1],[106,-1,-1],[102,4,0],[101,0,0],[100,111,1],[7,0,0],[1,56,1],[6,97,0],[4,92,19],[3,16,0],[8,57,0],[11,228,19]],\"name\":\"AIR Unit\",\"male\":true,\"rank\":2,\"id\":1700156360150},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,8,0],[7,1,0],[1,0,0],[6,1,2],[4,24,6],[3,12,0],[8,27,2],[11,30,0]],\"name\":\"Sheriff\",\"male\":true,\"rank\":12,\"id\":1700157749801},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,0,0],[1,0,0],[6,60,10],[4,64,1],[3,3,0],[8,2,0],[11,327,4]],\"name\":\"Cadet SD\",\"male\":false,\"rank\":1,\"id\":1700159895143},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,0,0],[1,0,0],[6,60,10],[4,64,1],[3,14,0],[8,35,0],[11,85,1]],\"name\":\"Deputy Sheriff I\",\"male\":false,\"rank\":2,\"id\":1700160266013},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,3,0],[1,0,0],[6,60,10],[4,64,1],[3,14,0],[8,35,0],[11,195,2]],\"name\":\"Deputy Sheriff II\",\"male\":false,\"rank\":2,\"id\":1700160630789},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,3,0],[1,0,0],[6,10,0],[4,157,3],[3,7,0],[8,23,0],[11,279,7]],\"name\":\"Detective\",\"male\":false,\"rank\":2,\"id\":1700161313768},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,43,0],[100,116,1],[7,0,0],[1,56,1],[6,51,0],[4,30,1],[3,117,9],[8,2,0],[11,230,1]],\"name\":\"Special Group I\",\"male\":false,\"rank\":2,\"id\":1700161717979},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,0,0],[1,0,0],[6,19,2],[4,133,23],[3,7,0],[8,39,2],[11,24,2]],\"name\":\"Sheriff\",\"male\":false,\"rank\":12,\"id\":1700162078087},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,41,0],[100,150,1],[7,0,0],[1,56,1],[6,24,0],[4,31,1],[3,104,9],[8,57,0],[11,220,1]],\"name\":\"Special Group I\",\"male\":true,\"rank\":2,\"id\":1700476268448}]'),
(17, 'Wardrobe', -2357.33, 3250.02, 105.043, 0, 0, '', 3, '[{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,195,1],[7,0,0],[1,232,2],[6,49,0],[4,22,2],[3,15,0],[8,249,0],[11,746,0]],\"name\":\"Pelmeshka\",\"male\":false,\"rank\":1,\"id\":1696791557716}]'),
(18, 'EMS Wardobe', -434.46, -349.635, 33.4936, 0, 16, '', NULL, '[{\"data\":[[107,11,4],[106,1,0],[102,33,0],[101,0,0],[100,8,0],[7,127,0],[1,0,0],[6,42,2],[4,28,11],[3,205,0],[8,57,0],[11,241,1]],\"name\":\"Trainee\",\"male\":true,\"rank\":1,\"id\":1700147683581},{\"data\":[[107,11,2],[106,1,0],[102,33,0],[101,0,0],[100,8,0],[7,127,0],[1,0,0],[6,42,2],[4,24,3],[3,204,0],[8,57,0],[11,250,1]],\"name\":\"Ordinator\",\"male\":true,\"rank\":3,\"id\":1700149529583},{\"data\":[[107,11,4],[106,1,0],[102,33,0],[101,0,0],[100,122,0],[7,126,0],[1,0,0],[6,42,2],[4,28,8],[3,204,0],[8,57,0],[11,250,0]],\"name\":\"Paramedic\",\"male\":true,\"rank\":4,\"id\":1700151128670},{\"data\":[[107,11,4],[106,1,0],[102,33,0],[101,0,0],[100,8,0],[7,-1,0],[1,264,0],[6,42,2],[4,28,8],[3,191,0],[8,57,0],[11,318,2]],\"name\":\"Jr.Specialist\",\"male\":true,\"rank\":5,\"id\":1700151995840},{\"data\":[[107,11,4],[106,22,0],[102,33,0],[101,0,0],[100,8,0],[7,126,0],[1,264,0],[6,42,2],[4,28,8],[3,88,0],[8,57,0],[11,317,2]],\"name\":\"Specialist\",\"male\":true,\"rank\":6,\"id\":1700152165407},{\"data\":[[107,11,4],[106,22,0],[102,33,0],[101,0,0],[100,121,0],[7,126,0],[1,0,0],[6,42,2],[4,28,8],[3,92,0],[8,73,5],[11,349,0]],\"name\":\"Doctor\",\"male\":true,\"rank\":8,\"id\":1700152547806},{\"data\":[[107,11,4],[106,22,0],[102,33,0],[101,0,0],[100,8,0],[7,126,0],[1,264,0],[6,42,2],[4,28,8],[3,86,0],[8,150,0],[11,294,4]],\"name\":\"Chief of Physician\",\"male\":true,\"rank\":13,\"id\":1700152780820},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,97,0],[1,0,0],[6,60,9],[4,111,0],[3,14,0],[8,2,0],[11,141,1]],\"name\":\"Trainee\",\"male\":false,\"rank\":1,\"id\":1700165028249},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,97,0],[1,0,0],[6,10,1],[4,99,1],[3,0,0],[8,2,0],[11,14,9]],\"name\":\"Ordinator\",\"male\":false,\"rank\":3,\"id\":1700165212180},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,96,0],[1,0,0],[6,114,0],[4,136,0],[3,109,1],[8,2,1],[11,258,0]],\"name\":\"Paramedic\",\"male\":false,\"rank\":4,\"id\":1700165675972},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,97,0],[1,0,0],[6,60,9],[4,150,3],[3,98,0],[8,2,0],[11,9,1]],\"name\":\"Jr.Specialist\",\"male\":false,\"rank\":5,\"id\":1700165915916},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,96,0],[1,0,0],[6,60,9],[4,112,2],[3,101,0],[8,2,0],[11,221,0]],\"name\":\"Specialist\",\"male\":false,\"rank\":6,\"id\":1700166011359},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,96,0],[1,0,0],[6,105,0],[4,112,2],[3,99,0],[8,37,0],[11,139,2]],\"name\":\"Doctor\",\"male\":false,\"rank\":1,\"id\":1700166188316},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,96,0],[1,0,0],[6,103,0],[4,134,0],[3,105,0],[8,183,0],[11,90,0]],\"name\":\"Chief of Physician\",\"male\":false,\"rank\":13,\"id\":1700166568803}]'),
(19, 'SAHP Wardobe', 1538.91, 810.533, 76.6558, 0, 7, '', NULL, '[{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,8,0],[7,0,0],[1,0,0],[6,97,0],[4,129,2],[3,11,0],[8,57,0],[11,319,3]],\"name\":\"Cadet SD\",\"male\":true,\"rank\":1,\"id\":1696440557326},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,0,0],[100,-1,-1],[7,0,0],[1,0,0],[6,97,0],[4,129,5],[3,0,0],[8,53,0],[11,183,0]],\"name\":\"Deputy Sheriff I\",\"male\":true,\"rank\":2,\"id\":1696440657144},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,0,0],[100,8,0],[7,0,0],[1,0,1],[6,1,2],[4,24,6],[3,12,0],[8,49,0],[11,166,0]],\"name\":\"Deputy Sheriff II\",\"male\":true,\"rank\":2,\"id\":1696441601235},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,0,0],[100,8,0],[7,1,0],[1,-1,0],[6,1,2],[4,24,6],[3,1,0],[8,53,1],[11,193,2]],\"name\":\"Detective I\",\"male\":true,\"rank\":2,\"id\":1700154422777},{\"data\":[[107,-1,-1],[106,-1,-1],[102,4,0],[101,0,0],[100,111,1],[7,0,0],[1,56,1],[6,97,0],[4,92,19],[3,16,0],[8,57,0],[11,228,19]],\"name\":\"AIR Unit\",\"male\":true,\"rank\":2,\"id\":1700156360150},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,8,0],[7,1,0],[1,0,0],[6,1,2],[4,24,6],[3,12,0],[8,27,2],[11,30,0]],\"name\":\"Sheriff\",\"male\":true,\"rank\":12,\"id\":1700157749801},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,0,0],[1,0,0],[6,60,10],[4,64,1],[3,3,0],[8,2,0],[11,327,4]],\"name\":\"Cadet SD\",\"male\":false,\"rank\":1,\"id\":1700159895143},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,0,0],[1,0,0],[6,60,10],[4,64,1],[3,14,0],[8,35,0],[11,85,1]],\"name\":\"Deputy Sheriff I\",\"male\":false,\"rank\":2,\"id\":1700160266013},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,3,0],[1,0,0],[6,60,10],[4,64,1],[3,14,0],[8,35,0],[11,195,2]],\"name\":\"Deputy Sheriff II\",\"male\":false,\"rank\":2,\"id\":1700160630789},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,3,0],[1,0,0],[6,10,0],[4,157,3],[3,7,0],[8,23,0],[11,279,7]],\"name\":\"Detective\",\"male\":false,\"rank\":2,\"id\":1700161313768},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,43,0],[100,116,1],[7,0,0],[1,56,1],[6,51,0],[4,30,1],[3,117,9],[8,2,0],[11,230,1]],\"name\":\"Special Group I\",\"male\":false,\"rank\":2,\"id\":1700161717979},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,-1,-1],[100,-1,-1],[7,0,0],[1,0,0],[6,19,2],[4,133,23],[3,7,0],[8,39,2],[11,24,2]],\"name\":\"Sheriff\",\"male\":false,\"rank\":12,\"id\":1700162078087},{\"data\":[[107,-1,-1],[106,-1,-1],[102,-1,-1],[101,41,0],[100,150,1],[7,0,0],[1,56,1],[6,24,0],[4,31,1],[3,104,9],[8,57,0],[11,220,1]],\"name\":\"Special Group I\",\"male\":true,\"rank\":2,\"id\":1700476268448}]');

-- --------------------------------------------------------

--
-- Table structure for table `log_entity`
--

CREATE TABLE `log_entity` (
  `id` int(11) NOT NULL,
  `text` varchar(1024) NOT NULL,
  `type` varchar(100) NOT NULL,
  `userId` int(11) NOT NULL DEFAULT 0,
  `target` int(11) DEFAULT 0,
  `time` int(11) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `log_family_entity`
--

CREATE TABLE `log_family_entity` (
  `id` int(11) NOT NULL,
  `text` varchar(1024) NOT NULL,
  `type` varchar(100) NOT NULL,
  `familyId` int(11) NOT NULL DEFAULT 0,
  `target` int(11) DEFAULT 0,
  `targetName` varchar(50) NOT NULL,
  `time` int(11) NOT NULL DEFAULT 0,
  `count` int(11) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `log_items_entity`
--

CREATE TABLE `log_items_entity` (
  `id` int(11) NOT NULL,
  `text` varchar(1024) NOT NULL,
  `ids` varchar(1024) NOT NULL,
  `who` varchar(1024) NOT NULL,
  `time` int(11) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `lsc_config_entity`
--

CREATE TABLE `lsc_config_entity` (
  `id` int(11) NOT NULL,
  `slotId` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `sector` int(11) NOT NULL,
  `level` int(11) NOT NULL,
  `target` varchar(255) NOT NULL,
  `percent` float NOT NULL,
  `isColor` tinyint(4) NOT NULL DEFAULT 0,
  `isWheelType` tinyint(4) NOT NULL DEFAULT 0,
  `isWheelTypeValue` tinyint(4) NOT NULL DEFAULT 0,
  `isColorMod` tinyint(4) NOT NULL DEFAULT 0,
  `default` int(11) DEFAULT NULL,
  `cost` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `lsc_config_entity`
--

INSERT INTO `lsc_config_entity` (`id`, `slotId`, `name`, `sector`, `level`, `target`, `percent`, `isColor`, `isWheelType`, `isWheelTypeValue`, `isColorMod`, `default`, `cost`) VALUES

-- --------------------------------------------------------

--
-- Table structure for table `market_history_entity`
--

CREATE TABLE `market_history_entity` (
  `id` int(11) NOT NULL,
  `itemConfigId` int(11) NOT NULL,
  `itemName` varchar(255) NOT NULL,
  `count` int(11) NOT NULL,
  `moneyIncome` int(11) NOT NULL,
  `buyerName` varchar(128) NOT NULL,
  `createDate` timestamp(6) NOT NULL DEFAULT current_timestamp(6),
  `sellerId` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- Table structure for table `market_item_entity`
--

CREATE TABLE `market_item_entity` (
  `id` int(11) NOT NULL,
  `itemId` int(11) NOT NULL,
  `price` int(11) NOT NULL,
  `deleteStockTime` int(11) DEFAULT NULL,
  `sellerId` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- Table structure for table `menu_ads_entity`
--

CREATE TABLE `menu_ads_entity` (
  `id` int(11) NOT NULL,
  `text` varchar(400) NOT NULL,
  `title` varchar(80) NOT NULL,
  `button` varchar(80) NOT NULL,
  `pic` varchar(80) NOT NULL,
  `poss` varchar(12000) NOT NULL DEFAULT '[]',
  `userId` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- Table structure for table `messages_entity`
--

CREATE TABLE `messages_entity` (
  `id` int(11) NOT NULL,
  `sender` int(11) NOT NULL,
  `target` int(11) NOT NULL,
  `text` varchar(1024) NOT NULL,
  `time` varchar(100) NOT NULL,
  `gps_x` int(11) NOT NULL DEFAULT 0,
  `gps_y` int(11) NOT NULL DEFAULT 0,
  `read_data` int(11) NOT NULL DEFAULT 0,
  `timestamp` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- Table structure for table `minstagram_followers`
--

CREATE TABLE `minstagram_followers` (
  `id` int(11) NOT NULL,
  `follower_id` int(11) NOT NULL,
  `follower_name` varchar(50) NOT NULL,
  `following_id` int(11) NOT NULL,
  `following_name` varchar(50) NOT NULL,
  `created_at` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `money_chest_entity`
--

CREATE TABLE `money_chest_entity` (
  `id` int(11) NOT NULL,
  `x` float NOT NULL,
  `y` float NOT NULL,
  `z` float NOT NULL,
  `d` int(11) NOT NULL,
  `fraction` int(11) NOT NULL,
  `money` int(11) NOT NULL DEFAULT 0,
  `day_limit` int(11) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `money_chest_entity`
--

INSERT INTO `money_chest_entity` (`id`, `x`, `y`, `z`, `d`, `fraction`, `money`, `day_limit`) VALUES


-- --------------------------------------------------------

--
-- Table structure for table `phone_entity`
--

CREATE TABLE `phone_entity` (
  `id` int(11) NOT NULL,
  `phone` int(11) NOT NULL,
  `settings_data` varchar(1024) NOT NULL DEFAULT '{"sound":false,"aviamode":false,"dark":false,"big":false,"background":"default-wallpaper"}',
  `contacts_data` varchar(5024) NOT NULL DEFAULT '[]',
  `history_data` varchar(5024) NOT NULL DEFAULT '[]',
  `blocked_data` varchar(5024) NOT NULL DEFAULT '[]'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `phone_entity`
--

INSERT INTO `phone_entity` (`id`, `phone`, `settings_data`, `contacts_data`, `history_data`, `blocked_data`) VALUES

-- --------------------------------------------------------

--
-- Table structure for table `promocode1x_use`
--

CREATE TABLE `promocode1x_use` (
  `id` int(11) NOT NULL,
  `promocodeId` int(11) NOT NULL,
  `userId` int(11) NOT NULL,
  `activatedAt` datetime(6) NOT NULL DEFAULT current_timestamp(6)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- Table structure for table `promocodes1x`
--

CREATE TABLE `promocodes1x` (
  `id` int(11) NOT NULL,
  `name` varchar(60) NOT NULL,
  `expiredAt` int(11) NOT NULL,
  `bonuses` varchar(1024) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `promocodes1x`
--

INSERT INTO `promocodes1x` (`id`, `name`, `expiredAt`, `bonuses`) VALUES

-- --------------------------------------------------------

--
-- Table structure for table `promocode_list`
--

CREATE TABLE `promocode_list` (
  `id` int(11) NOT NULL,
  `code` varchar(60) NOT NULL,
  `money` int(11) NOT NULL DEFAULT 0,
  `time_end` int(11) NOT NULL DEFAULT 0,
  `time` int(11) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- Table structure for table `promocode_use_entity`
--

CREATE TABLE `promocode_use_entity` (
  `id` int(11) NOT NULL,
  `code` varchar(60) NOT NULL,
  `accountId` int(11) NOT NULL DEFAULT 0,
  `media` int(11) NOT NULL DEFAULT 0,
  `time` int(11) NOT NULL DEFAULT 0,
  `userId` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- Table structure for table `quest_entity`
--

CREATE TABLE `quest_entity` (
  `dbId` int(11) NOT NULL,
  `createdAt` datetime(6) NOT NULL DEFAULT current_timestamp(6),
  `questId` varchar(50) NOT NULL,
  `complete` tinyint(4) NOT NULL,
  `dataJson` varchar(512) DEFAULT NULL,
  `userId` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- Table structure for table `race_category_entity`
--

CREATE TABLE `race_category_entity` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL DEFAULT '',
  `carrs` varchar(5000) NOT NULL DEFAULT '[]'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `race_category_entity`
--

INSERT INTO `race_category_entity` (`id`, `name`, `carrs`) VALUES

-- --------------------------------------------------------

--
-- Table structure for table `race_entity`
--

CREATE TABLE `race_entity` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL DEFAULT '',
  `type` varchar(10) NOT NULL DEFAULT 'line',
  `uses` int(11) NOT NULL DEFAULT 0,
  `status` int(11) NOT NULL DEFAULT 0,
  `userId` int(11) NOT NULL DEFAULT 0,
  `carsId` int(11) NOT NULL DEFAULT 0,
  `poss` varchar(5000) NOT NULL DEFAULT '[]',
  `startss` varchar(5000) NOT NULL DEFAULT '[]'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `race_entity`
--

INSERT INTO `race_entity` (`id`, `name`, `type`, `uses`, `status`, `userId`, `carsId`, `poss`, `startss`) VALUES

-- --------------------------------------------------------

--
-- Table structure for table `rp_history_entity`
--

CREATE TABLE `rp_history_entity` (
  `id` int(11) NOT NULL,
  `text` varchar(1024) NOT NULL,
  `time` int(11) NOT NULL DEFAULT 0,
  `userId` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- Table structure for table `shooting_rating_entity`
--

CREATE TABLE `shooting_rating_entity` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `userId` int(11) NOT NULL DEFAULT 0,
  `time` int(11) NOT NULL DEFAULT 0,
  `item` int(11) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- Table structure for table `special_log`
--

CREATE TABLE `special_log` (
  `id` int(11) NOT NULL,
  `text` varchar(2048) NOT NULL,
  `userId` int(11) NOT NULL DEFAULT 0,
  `target` int(11) DEFAULT 0,
  `time` int(11) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- Table structure for table `user_dating_entity`
--

CREATE TABLE `user_dating_entity` (
  `id` int(11) NOT NULL,
  `name` varchar(1024) NOT NULL,
  `userId` int(11) DEFAULT NULL,
  `targetId` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- Table structure for table `user_entity`
--

CREATE TABLE `user_entity` (
  `id` int(11) NOT NULL,
  `admin_name` varchar(100) NOT NULL DEFAULT '',
  `rp_name` varchar(100) NOT NULL,
  `chips` int(11) NOT NULL DEFAULT 0,
  `money` int(11) NOT NULL DEFAULT 5000,
  `bank_money` int(11) NOT NULL DEFAULT 0,
  `bank_number` varchar(256) NOT NULL DEFAULT '',
  `bank_tarif` int(11) NOT NULL DEFAULT 0,
  `crypto_money` int(11) NOT NULL DEFAULT 0,
  `crypto_number` varchar(30) DEFAULT NULL,
  `exp` int(11) NOT NULL DEFAULT 0,
  `level` int(11) NOT NULL DEFAULT 1,
  `fraction` int(11) NOT NULL DEFAULT 0,
  `rank` int(11) NOT NULL DEFAULT 0,
  `fraction_warns` int(11) NOT NULL DEFAULT 0,
  `tag` varchar(255) DEFAULT NULL,
  `position` varchar(200) NOT NULL DEFAULT '{"x":0,"y":0,"z":0,"h":0,"d":0}',
  `skin` varchar(2048) DEFAULT NULL,
  `tattoos` varchar(1000) NOT NULL DEFAULT '[]',
  `dress` varchar(1000) NOT NULL DEFAULT '{"bracelet":0,"watch":0,"ear":0,"glasses":0,"hat":0,"accessorie":0,"accessorie2":0,"foot":0,"leg":0,"torso":0,"mask":0}',
  `age` int(11) NOT NULL DEFAULT 0,
  `health` int(11) NOT NULL DEFAULT 100,
  `armour` int(11) NOT NULL DEFAULT 0,
  `water` float NOT NULL DEFAULT 1000,
  `food` float NOT NULL DEFAULT 1000,
  `social_number` varchar(20) DEFAULT NULL,
  `prison` varchar(512) DEFAULT NULL,
  `jail_time` int(11) NOT NULL DEFAULT 0,
  `jail_time_admin` int(11) NOT NULL DEFAULT 0,
  `jail_reason` varchar(100) DEFAULT '',
  `jail_reason_admin` varchar(100) DEFAULT '',
  `wanted_level` int(11) NOT NULL DEFAULT 0,
  `wanted_reason` varchar(512) DEFAULT NULL,
  `hotkeys` varchar(512) NOT NULL DEFAULT '[0,0,0,0,0]',
  `heal_time` int(11) NOT NULL DEFAULT 0,
  `ill_data` varchar(800) NOT NULL DEFAULT '{}',
  `job_stats_data` varchar(800) NOT NULL DEFAULT '{}',
  `licenses_data` varchar(500) NOT NULL DEFAULT '[]',
  `purchased_anims` varchar(500) NOT NULL DEFAULT '[]',
  `quests_data` text DEFAULT NULL,
  `online` int(11) NOT NULL DEFAULT 0,
  `ban_end` int(11) NOT NULL DEFAULT 0,
  `ban_admin` int(11) NOT NULL DEFAULT 0,
  `ban_reason` varchar(500) DEFAULT NULL,
  `warns_data` text DEFAULT NULL,
  `vehicles_limit` int(11) NOT NULL DEFAULT 0,
  `admin_level` int(11) NOT NULL DEFAULT 0,
  `helper_level` int(11) NOT NULL DEFAULT 0,
  `deliver_total` int(11) NOT NULL DEFAULT 0,
  `deliver_current` int(11) NOT NULL DEFAULT 0,
  `deliver_level` int(11) NOT NULL DEFAULT 0,
  `vip` varchar(400) DEFAULT NULL,
  `vip_end` int(11) NOT NULL DEFAULT 0,
  `quest_line` int(11) NOT NULL DEFAULT 0,
  `success_item` text DEFAULT NULL,
  `achievements_item` text DEFAULT NULL,
  `date_reg` int(11) NOT NULL DEFAULT 0,
  `date_auth` int(11) NOT NULL DEFAULT 0,
  `played_time` int(11) NOT NULL DEFAULT 0,
  `family` int(11) NOT NULL DEFAULT 0,
  `familyRank` int(11) NOT NULL DEFAULT 0,
  `familyScores` int(11) NOT NULL DEFAULT 0,
  `familyReputationPoints` int(11) NOT NULL DEFAULT 0,
  `playtimecar` int(11) NOT NULL DEFAULT 0,
  `inventory_level` int(11) NOT NULL DEFAULT 0,
  `drift_best` int(11) NOT NULL DEFAULT 0,
  `roulette_storage` text DEFAULT NULL,
  `robberyTask_nextAvailableTime` int(11) NOT NULL DEFAULT 0,
  `isCasinoHelpShowed` tinyint(4) NOT NULL DEFAULT 0,
  `farmerExp` int(11) NOT NULL DEFAULT 0,
  `selectedBag` int(11) DEFAULT NULL,
  `isFreeChipTuningUsed` tinyint(4) NOT NULL DEFAULT 0,
  `candyCount` int(11) NOT NULL DEFAULT 0,
  `lollipops` int(11) NOT NULL DEFAULT 0,
  `fish_stats` varchar(800) NOT NULL DEFAULT '{}',
  `walkingStyle` int(11) NOT NULL DEFAULT 0,
  `_stats` varchar(800) NOT NULL DEFAULT '{}',
  `accountId` int(11) DEFAULT NULL,
  `partnerId` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `user_entity`
--

INSERT INTO `user_entity` (`id`, `admin_name`, `rp_name`, `chips`, `money`, `bank_money`, `bank_number`, `bank_tarif`, `crypto_money`, `crypto_number`, `exp`, `level`, `fraction`, `rank`, `fraction_warns`, `tag`, `position`, `skin`, `tattoos`, `dress`, `age`, `health`, `armour`, `water`, `food`, `social_number`, `prison`, `jail_time`, `jail_time_admin`, `jail_reason`, `jail_reason_admin`, `wanted_level`, `wanted_reason`, `hotkeys`, `heal_time`, `ill_data`, `job_stats_data`, `licenses_data`, `purchased_anims`, `quests_data`, `online`, `ban_end`, `ban_admin`, `ban_reason`, `warns_data`, `vehicles_limit`, `admin_level`, `helper_level`, `deliver_total`, `deliver_current`, `deliver_level`, `vip`, `vip_end`, `quest_line`, `success_item`, `achievements_item`, `date_reg`, `date_auth`, `played_time`, `family`, `familyRank`, `familyScores`, `familyReputationPoints`, `playtimecar`, `inventory_level`, `drift_best`, `roulette_storage`, `robberyTask_nextAvailableTime`, `isCasinoHelpShowed`, `farmerExp`, `selectedBag`, `isFreeChipTuningUsed`, `candyCount`, `lollipops`, `fish_stats`, `walkingStyle`, `_stats`, `accountId`, `partnerId`) VALUES
(1, '', 'Admin Root', 0, 2450, 0, '', 0, 0, NULL, 0, 1, 0, 0, 0, NULL, '{\"x\":-658.7493286132812,\"y\":-857.6625366210938,\"z\":24.490055084228516,\"h\":-39.87171936035156,\"d\":0}', '{\"SEX\":0,\"SHAPE_THRID_ID\":0,\"SKIN_THRID_ID\":0,\"SHAPE_SECOND_ID\":0,\"SKIN_SECOND_ID\":0,\"SHAPE_MIX\":0,\"SKIN_MIX\":0,\"HAIR\":0,\"HAIR_COLOR\":1,\"HAIR_COLOR2\":1,\"EYE_COLOR\":0,\"EYEBROWS_OPACITY\":1,\"EYEBROWS\":0,\"EYEBROWS_COLOR\":1,\"OVERLAY\":0,\"OVERLAY_COLOR\":1,\"OVERLAY_OPACITY\":1,\"OVERLAY9\":0,\"OVERLAY9_COLOR\":1,\"OVERLAY9_OPACITY\":1,\"OVERLAY8\":-1,\"OVERLAY8_COLOR\":1,\"OVERLAY5\":-1,\"OVERLAY5_COLOR\":1,\"OVERLAY4\":-1,\"OVERLAY4_COLOR\":1,\"OVERLAY4_OPACITY\":1,\"OVERLAY10\":-1,\"OVERLAY10_COLOR\":1,\"LIPS\":0,\"LIPS_OPACITY\":0,\"LIPS_COLOR\":0,\"BLUSH\":0,\"BLUSH_OPACITY\":0,\"BLUSH_COLOR\":0,\"NAILS\":-1,\"FACE_SPECIFICATIONS\":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}', '[]', '{\"bracelet\":0,\"watch\":0,\"ear\":0,\"glasses\":0,\"hat\":0,\"accessorie\":0,\"accessorie2\":0,\"foot\":662,\"leg\":643,\"torso\":642,\"mask\":0}', 18, 100, 0, 992.92, 992.92, NULL, NULL, 0, 0, '', '', 0, NULL, '[0,0,0,0,0]', 0, '{\"narko\":0,\"alco\":0,\"food\":0}', '{}', '[]', '[]', '[]', 1753788949, 0, 0, NULL, '[]', 0, 10, 0, 0, 0, 0, NULL, 0, 2, '[851,850]', '{\"24hours\":[1,0],\"48hours\":[1,0],\"72hours\":[1,0],\"500hours\":[1,0],\"jobferma\":[0,0],\"jobferma2\":[0,0],\"jobferma3\":[0,0],\"jobbuilder\":[0,0],\"jobbuilder1\":[0,0],\"jobbuilder2\":[0,0],\"jobwash\":[0,0],\"jobwash1\":[0,0],\"jobwash2\":[0,0],\"jobtoni\":[0,0],\"jobtoni1\":[0,0],\"jobtoni2\":[0,0],\"buyhouse\":[0,0],\"buylic\":[0,0],\"buylic1\":[0,0],\"buylic2\":[0,0],\"buylic3\":[0,0],\"buylic4\":[0,0],\"buylic5\":[0,0],\"Fishman\":[0,0],\"duelman\":[0,0],\"duelman1\":[0,0],\"freeworkman\":[0,0],\"meet\":[0,0],\"adminevent\":[0,0],\"invitehouse\":[0,0],\"jobmoneyall\":[0,0],\"247magazine\":[2400,0],\"buytunning\":[0,0],\"buyweapons\":[0,0],\"buyclotches\":[0,0],\"buytatu\":[0,0],\"buybarber\":[0,0],\"winsplacerace\":[0,0],\"winsrace\":[0,0],\"sellcarsruki\":[0,0],\"sellcarsgos\":[0,0],\"passtaxi\":[0,0],\"drivetaxi\":[0,0],\"drivetruck\":[0,0],\"vzlommachin\":[0,0],\"otdelkahati\":[0,0],\"otdelkahati1\":[0,0],\"achiev\":[0,0],\"achiev1\":[0,0],\"achiev2\":[0,0],\"driftpoint1\":[0,0],\"driftpoint2\":[0,0],\"driftpoint3\":[0,0],\"rouleteCountWins\":[0,0],\"rouleteCountWins100\":[0,0],\"diceWinsCount20\":[0,0],\"diceWinsCount100\":[0,0],\"slotWinsCount20\":[0,0],\"slotWinsCount100\":[0,0],\"rouleteWinsSum2\":[0,0],\"rouleteWinsSum15\":[0,0],\"diceWinsSum2\":[0,0],\"diceWinsSum25\":[0,0],\"slotsWinsSum2\":[0,0],\"slotsWinsSum50\":[0,0],\"usecartpirat\":[0,0],\"usecarttreasures\":[0,0],\"usecartlocman\":[0,0]}', 1753788608, 1753788949, 6, 0, 0, 0, 0, 6, 0, 0, NULL, 0, 0, 0, NULL, 0, 0, 0, '{}', 0, '{\"totalPlayedTime\":1,\"totalMoneySpend\":2550}', 3, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `user_gift_entity`
--

CREATE TABLE `user_gift_entity` (
  `id` int(11) NOT NULL,
  `item_id` int(11) NOT NULL,
  `userFromId` int(11) NOT NULL,
  `userToId` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- Table structure for table `vehicle_configs_entity`
--

CREATE TABLE `vehicle_configs_entity` (
  `id` int(11) NOT NULL,
  `model` varchar(100) NOT NULL,
  `name` varchar(200) NOT NULL,
  `cost` int(11) NOT NULL DEFAULT 0,
  `count` int(11) NOT NULL DEFAULT 0,
  `stock` int(11) NOT NULL DEFAULT 0,
  `fuel_max` int(11) NOT NULL DEFAULT 0,
  `fuel_min` int(11) NOT NULL DEFAULT 0,
  `fuel_type` int(11) NOT NULL DEFAULT 0,
  `autopilot` int(11) NOT NULL DEFAULT 0,
  `license` varchar(255) NOT NULL DEFAULT '',
  `multiple` int(11) NOT NULL DEFAULT 100,
  `maxSpeed` int(11) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `vehicle_configs_entity`
--

INSERT INTO `vehicle_configs_entity` (`id`, `model`, `name`, `cost`, `count`, `stock`, `fuel_max`, `fuel_min`, `fuel_type`, `autopilot`, `license`, `multiple`, `maxSpeed`) VALUES

-- --------------------------------------------------------

--
-- Table structure for table `vehicle_entity`
--

CREATE TABLE `vehicle_entity` (
  `id` int(11) NOT NULL,
  `model` varchar(100) NOT NULL,
  `position` varchar(300) NOT NULL DEFAULT '{"x":0,"y":0,"z":0,"h":0,"d":0}',
  `color_primary` varchar(100) NOT NULL DEFAULT '[0,0,0]',
  `color_secondary` varchar(100) NOT NULL DEFAULT '[0,0,0]',
  `color_neon` varchar(100) NOT NULL DEFAULT '[255,0,0]',
  `color_tyre_smoke` varchar(100) NOT NULL DEFAULT '[255,0,0]',
  `number` varchar(10) NOT NULL DEFAULT '',
  `tax` int(11) NOT NULL DEFAULT 0,
  `cost` int(11) NOT NULL DEFAULT 0,
  `donate` int(11) NOT NULL DEFAULT 0,
  `fuel` int(11) NOT NULL DEFAULT 0,
  `key` int(11) NOT NULL DEFAULT 0,
  `keyProtect` int(11) NOT NULL DEFAULT 0,
  `fine` int(11) NOT NULL DEFAULT 0,
  `fine_day` int(11) NOT NULL DEFAULT 0,
  `fine_reason` varchar(300) DEFAULT NULL,
  `tuning_data` varchar(1024) NOT NULL DEFAULT '[]',
  `livery` int(11) NOT NULL DEFAULT 0,
  `dirt` float NOT NULL DEFAULT 0,
  `driftAngle` int(11) NOT NULL DEFAULT 0,
  `driftSpeed` int(11) NOT NULL DEFAULT 0,
  `fromRank` int(11) NOT NULL DEFAULT 0,
  `chipTuningData` varchar(1024) DEFAULT NULL,
  `isAutopilotInstalled` tinyint(4) NOT NULL DEFAULT 0,
  `carSharingData` varchar(1024) DEFAULT NULL,
  `userId` int(11) DEFAULT NULL,
  `familyId` int(11) DEFAULT NULL,
  `isAutoSoundInstalled` tinyint(4) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- Table structure for table `vote_entity`
--

CREATE TABLE `vote_entity` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `list` text NOT NULL,
  `list_res` text NOT NULL,
  `start` int(11) NOT NULL DEFAULT 0,
  `end` int(11) NOT NULL DEFAULT 0,
  `closed` int(11) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- Table structure for table `vote_list`
--

CREATE TABLE `vote_list` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `user` int(11) NOT NULL,
  `vote` int(11) NOT NULL,
  `variant` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

-- --------------------------------------------------------

--
-- Table structure for table `warehouse_entity`
--

CREATE TABLE `warehouse_entity` (
  `id` int(11) NOT NULL,
  `x` float NOT NULL DEFAULT 0,
  `y` float NOT NULL DEFAULT 0,
  `z` float NOT NULL DEFAULT 0,
  `h` int(11) NOT NULL DEFAULT 0,
  `d` int(11) NOT NULL DEFAULT 0,
  `price` int(11) NOT NULL DEFAULT 0,
  `key` int(11) NOT NULL DEFAULT 0,
  `tax` int(11) NOT NULL DEFAULT 0,
  `chestsData` text NOT NULL,
  `userId` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci ROW_FORMAT=DYNAMIC;

--
-- Dumping data for table `warehouse_entity`
--

INSERT INTO `warehouse_entity` (`id`, `x`, `y`, `z`, `h`, `d`, `price`, `key`, `tax`, `chestsData`, `userId`) VALUES

--
-- Indexes for dumped tables
--

--
-- Indexes for table `account_entity`
--
ALTER TABLE `account_entity`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `bank_history_entity`
--
ALTER TABLE `bank_history_entity`
  ADD PRIMARY KEY (`id`) USING BTREE,
  ADD KEY `FK_49c21842d1c5dc84284e654eb6b` (`userId`);

--
-- Indexes for table `battle_pass_entity`
--
ALTER TABLE `battle_pass_entity`
  ADD PRIMARY KEY (`id`) USING BTREE,
  ADD KEY `FK_052d6f153936e9f56dd86981b7b` (`userId`);

--
-- Indexes for table `black_list_entity`
--
ALTER TABLE `black_list_entity`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `business_clients_rating_entity`
--
ALTER TABLE `business_clients_rating_entity`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `business_entity`
--
ALTER TABLE `business_entity`
  ADD PRIMARY KEY (`id`) USING BTREE,
  ADD KEY `FK_56c2275b5347d1aa3a29bd53151` (`userId`) USING BTREE;

--
-- Indexes for table `business_history_entity`
--
ALTER TABLE `business_history_entity`
  ADD PRIMARY KEY (`id`) USING BTREE,
  ADD KEY `FK_cdb49c725d4bdbfad3ca2625c92` (`businessId`);

--
-- Indexes for table `business_tax_log_entity`
--
ALTER TABLE `business_tax_log_entity`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `donate_entity`
--
ALTER TABLE `donate_entity`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `dress_entity`
--
ALTER TABLE `dress_entity`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `duel_rating_entity`
--
ALTER TABLE `duel_rating_entity`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `family_entity`
--
ALTER TABLE `family_entity`
  ADD PRIMARY KEY (`id`) USING BTREE,
  ADD UNIQUE KEY `IDX_4b0773274107463fd343da48d7` (`name`) USING BTREE;

--
-- Indexes for table `fractions_entity`
--
ALTER TABLE `fractions_entity`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `fraction_chest_entity`
--
ALTER TABLE `fraction_chest_entity`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `fraction_chest_order_entity`
--
ALTER TABLE `fraction_chest_order_entity`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `fraction_garage_entity`
--
ALTER TABLE `fraction_garage_entity`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `furniture_entity`
--
ALTER TABLE `furniture_entity`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `gang_war_entity`
--
ALTER TABLE `gang_war_entity`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `house_entity`
--
ALTER TABLE `house_entity`
  ADD PRIMARY KEY (`id`) USING BTREE,
  ADD KEY `FK_d5f53f7f0f3fc1aedf4a2fa3df2` (`userId`),
  ADD KEY `FK_0cd1ca57fa7f83e8730b6b0a5d7` (`familyId`);

--
-- Indexes for table `island_battle_entity`
--
ALTER TABLE `island_battle_entity`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `item_entity`
--
ALTER TABLE `item_entity`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `job_dress_entity`
--
ALTER TABLE `job_dress_entity`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `log_entity`
--
ALTER TABLE `log_entity`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `log_family_entity`
--
ALTER TABLE `log_family_entity`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `log_items_entity`
--
ALTER TABLE `log_items_entity`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `lsc_config_entity`
--
ALTER TABLE `lsc_config_entity`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `market_history_entity`
--
ALTER TABLE `market_history_entity`
  ADD PRIMARY KEY (`id`) USING BTREE,
  ADD KEY `FK_90b2ba0768c7e23694be02211d3` (`sellerId`);

--
-- Indexes for table `market_item_entity`
--
ALTER TABLE `market_item_entity`
  ADD PRIMARY KEY (`id`) USING BTREE,
  ADD KEY `FK_a7dcc657e27c1b30c4ac194959c` (`sellerId`);

--
-- Indexes for table `menu_ads_entity`
--
ALTER TABLE `menu_ads_entity`
  ADD PRIMARY KEY (`id`) USING BTREE,
  ADD KEY `FK_56e97ceddf051aef2202f6576f4` (`userId`);

--
-- Indexes for table `messages_entity`
--
ALTER TABLE `messages_entity`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `minstagram_followers`
--
ALTER TABLE `minstagram_followers`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_follow` (`follower_id`,`following_id`),
  ADD KEY `idx_follower` (`follower_id`),
  ADD KEY `idx_following` (`following_id`);

--
-- Indexes for table `money_chest_entity`
--
ALTER TABLE `money_chest_entity`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `phone_entity`
--
ALTER TABLE `phone_entity`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `promocode1x_use`
--
ALTER TABLE `promocode1x_use`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `promocodes1x`
--
ALTER TABLE `promocodes1x`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `promocode_list`
--
ALTER TABLE `promocode_list`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `promocode_use_entity`
--
ALTER TABLE `promocode_use_entity`
  ADD PRIMARY KEY (`id`) USING BTREE,
  ADD KEY `FK_69071ee1d4983f31169a917f550` (`userId`);

--
-- Indexes for table `quest_entity`
--
ALTER TABLE `quest_entity`
  ADD PRIMARY KEY (`dbId`) USING BTREE,
  ADD KEY `FK_53a28017484a0622ca170574d08` (`userId`);

--
-- Indexes for table `race_category_entity`
--
ALTER TABLE `race_category_entity`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `race_entity`
--
ALTER TABLE `race_entity`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `rp_history_entity`
--
ALTER TABLE `rp_history_entity`
  ADD PRIMARY KEY (`id`) USING BTREE,
  ADD KEY `FK_03e8f00826afc790af7c975c862` (`userId`);

--
-- Indexes for table `shooting_rating_entity`
--
ALTER TABLE `shooting_rating_entity`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `special_log`
--
ALTER TABLE `special_log`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `user_dating_entity`
--
ALTER TABLE `user_dating_entity`
  ADD PRIMARY KEY (`id`) USING BTREE,
  ADD KEY `FK_6074a4dcba7aec4749d6126edf2` (`userId`),
  ADD KEY `FK_3dc0ed80b168e8e0e09ebed60a0` (`targetId`);

--
-- Indexes for table `user_entity`
--
ALTER TABLE `user_entity`
  ADD PRIMARY KEY (`id`) USING BTREE,
  ADD UNIQUE KEY `REL_c247858e4caacbe6e5cbc6899b` (`partnerId`) USING BTREE,
  ADD KEY `FK_8e1d2da6969e3661a31fba88164` (`accountId`);

--
-- Indexes for table `user_gift_entity`
--
ALTER TABLE `user_gift_entity`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `vehicle_configs_entity`
--
ALTER TABLE `vehicle_configs_entity`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `vehicle_entity`
--
ALTER TABLE `vehicle_entity`
  ADD PRIMARY KEY (`id`) USING BTREE,
  ADD KEY `FK_46d788f355893d4c7f2068c4f14` (`userId`),
  ADD KEY `FK_61052a027cc29cd8285781b5e64` (`familyId`);

--
-- Indexes for table `vote_entity`
--
ALTER TABLE `vote_entity`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `vote_list`
--
ALTER TABLE `vote_list`
  ADD PRIMARY KEY (`id`) USING BTREE;

--
-- Indexes for table `warehouse_entity`
--
ALTER TABLE `warehouse_entity`
  ADD PRIMARY KEY (`id`) USING BTREE,
  ADD KEY `FK_350d2aa91c83d6e1f169456552d` (`userId`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `account_entity`
--
ALTER TABLE `account_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `bank_history_entity`
--
ALTER TABLE `bank_history_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `battle_pass_entity`
--
ALTER TABLE `battle_pass_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `black_list_entity`
--
ALTER TABLE `black_list_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `business_clients_rating_entity`
--
ALTER TABLE `business_clients_rating_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `business_entity`
--
ALTER TABLE `business_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=268;

--
-- AUTO_INCREMENT for table `business_history_entity`
--
ALTER TABLE `business_history_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=963;

--
-- AUTO_INCREMENT for table `business_tax_log_entity`
--
ALTER TABLE `business_tax_log_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- AUTO_INCREMENT for table `donate_entity`
--
ALTER TABLE `donate_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `dress_entity`
--
ALTER TABLE `dress_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1106;

--
-- AUTO_INCREMENT for table `duel_rating_entity`
--
ALTER TABLE `duel_rating_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `family_entity`
--
ALTER TABLE `family_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `fractions_entity`
--
ALTER TABLE `fractions_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `fraction_chest_entity`
--
ALTER TABLE `fraction_chest_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=27;

--
-- AUTO_INCREMENT for table `fraction_chest_order_entity`
--
ALTER TABLE `fraction_chest_order_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `fraction_garage_entity`
--
ALTER TABLE `fraction_garage_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=30;

--
-- AUTO_INCREMENT for table `furniture_entity`
--
ALTER TABLE `furniture_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `gang_war_entity`
--
ALTER TABLE `gang_war_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=101;

--
-- AUTO_INCREMENT for table `house_entity`
--
ALTER TABLE `house_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1359;

--
-- AUTO_INCREMENT for table `island_battle_entity`
--
ALTER TABLE `island_battle_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `item_entity`
--
ALTER TABLE `item_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=42;

--
-- AUTO_INCREMENT for table `job_dress_entity`
--
ALTER TABLE `job_dress_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT for table `log_entity`
--
ALTER TABLE `log_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `log_family_entity`
--
ALTER TABLE `log_family_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `log_items_entity`
--
ALTER TABLE `log_items_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `lsc_config_entity`
--
ALTER TABLE `lsc_config_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=55;

--
-- AUTO_INCREMENT for table `market_history_entity`
--
ALTER TABLE `market_history_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `market_item_entity`
--
ALTER TABLE `market_item_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `menu_ads_entity`
--
ALTER TABLE `menu_ads_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `messages_entity`
--
ALTER TABLE `messages_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `minstagram_followers`
--
ALTER TABLE `minstagram_followers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `money_chest_entity`
--
ALTER TABLE `money_chest_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `phone_entity`
--
ALTER TABLE `phone_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=69;

--
-- AUTO_INCREMENT for table `promocode1x_use`
--
ALTER TABLE `promocode1x_use`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=79;

--
-- AUTO_INCREMENT for table `promocodes1x`
--
ALTER TABLE `promocodes1x`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `promocode_list`
--
ALTER TABLE `promocode_list`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `promocode_use_entity`
--
ALTER TABLE `promocode_use_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=54;

--
-- AUTO_INCREMENT for table `quest_entity`
--
ALTER TABLE `quest_entity`
  MODIFY `dbId` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `race_category_entity`
--
ALTER TABLE `race_category_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `race_entity`
--
ALTER TABLE `race_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `rp_history_entity`
--
ALTER TABLE `rp_history_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `shooting_rating_entity`
--
ALTER TABLE `shooting_rating_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `special_log`
--
ALTER TABLE `special_log`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `user_dating_entity`
--
ALTER TABLE `user_dating_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=99;

--
-- AUTO_INCREMENT for table `user_entity`
--
ALTER TABLE `user_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=52;

--
-- AUTO_INCREMENT for table `user_gift_entity`
--
ALTER TABLE `user_gift_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `vehicle_configs_entity`
--
ALTER TABLE `vehicle_configs_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=499;

--
-- AUTO_INCREMENT for table `vehicle_entity`
--
ALTER TABLE `vehicle_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `vote_entity`
--
ALTER TABLE `vote_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `vote_list`
--
ALTER TABLE `vote_list`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `warehouse_entity`
--
ALTER TABLE `warehouse_entity`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6032;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `bank_history_entity`
--
ALTER TABLE `bank_history_entity`
  ADD CONSTRAINT `FK_49c21842d1c5dc84284e654eb6b` FOREIGN KEY (`userId`) REFERENCES `user_entity` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

--
-- Constraints for table `battle_pass_entity`
--
ALTER TABLE `battle_pass_entity`
  ADD CONSTRAINT `FK_052d6f153936e9f56dd86981b7b` FOREIGN KEY (`userId`) REFERENCES `user_entity` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

--
-- Constraints for table `business_entity`
--
ALTER TABLE `business_entity`
  ADD CONSTRAINT `FK_56c2275b5347d1aa3a29bd53151` FOREIGN KEY (`userId`) REFERENCES `user_entity` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Constraints for table `business_history_entity`
--
ALTER TABLE `business_history_entity`
  ADD CONSTRAINT `FK_cdb49c725d4bdbfad3ca2625c92` FOREIGN KEY (`businessId`) REFERENCES `business_entity` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

--
-- Constraints for table `house_entity`
--
ALTER TABLE `house_entity`
  ADD CONSTRAINT `FK_0cd1ca57fa7f83e8730b6b0a5d7` FOREIGN KEY (`familyId`) REFERENCES `family_entity` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `FK_d5f53f7f0f3fc1aedf4a2fa3df2` FOREIGN KEY (`userId`) REFERENCES `user_entity` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Constraints for table `market_history_entity`
--
ALTER TABLE `market_history_entity`
  ADD CONSTRAINT `FK_90b2ba0768c7e23694be02211d3` FOREIGN KEY (`sellerId`) REFERENCES `user_entity` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

--
-- Constraints for table `market_item_entity`
--
ALTER TABLE `market_item_entity`
  ADD CONSTRAINT `FK_a7dcc657e27c1b30c4ac194959c` FOREIGN KEY (`sellerId`) REFERENCES `user_entity` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

--
-- Constraints for table `menu_ads_entity`
--
ALTER TABLE `menu_ads_entity`
  ADD CONSTRAINT `FK_56e97ceddf051aef2202f6576f4` FOREIGN KEY (`userId`) REFERENCES `user_entity` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Constraints for table `promocode_use_entity`
--
ALTER TABLE `promocode_use_entity`
  ADD CONSTRAINT `FK_69071ee1d4983f31169a917f550` FOREIGN KEY (`userId`) REFERENCES `user_entity` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Constraints for table `quest_entity`
--
ALTER TABLE `quest_entity`
  ADD CONSTRAINT `FK_53a28017484a0622ca170574d08` FOREIGN KEY (`userId`) REFERENCES `user_entity` (`id`) ON DELETE CASCADE ON UPDATE NO ACTION;

--
-- Constraints for table `rp_history_entity`
--
ALTER TABLE `rp_history_entity`
  ADD CONSTRAINT `FK_03e8f00826afc790af7c975c862` FOREIGN KEY (`userId`) REFERENCES `user_entity` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Constraints for table `user_dating_entity`
--
ALTER TABLE `user_dating_entity`
  ADD CONSTRAINT `FK_3dc0ed80b168e8e0e09ebed60a0` FOREIGN KEY (`targetId`) REFERENCES `user_entity` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `FK_6074a4dcba7aec4749d6126edf2` FOREIGN KEY (`userId`) REFERENCES `user_entity` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Constraints for table `user_entity`
--
ALTER TABLE `user_entity`
  ADD CONSTRAINT `FK_8e1d2da6969e3661a31fba88164` FOREIGN KEY (`accountId`) REFERENCES `account_entity` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `FK_c247858e4caacbe6e5cbc6899b5` FOREIGN KEY (`partnerId`) REFERENCES `user_entity` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Constraints for table `vehicle_entity`
--
ALTER TABLE `vehicle_entity`
  ADD CONSTRAINT `FK_46d788f355893d4c7f2068c4f14` FOREIGN KEY (`userId`) REFERENCES `user_entity` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `FK_61052a027cc29cd8285781b5e64` FOREIGN KEY (`familyId`) REFERENCES `family_entity` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Constraints for table `warehouse_entity`
--
ALTER TABLE `warehouse_entity`
  ADD CONSTRAINT `FK_350d2aa91c83d6e1f169456552d` FOREIGN KEY (`userId`) REFERENCES `user_entity` (`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
