-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Generation Time: Dec 03, 2024 at 09:25 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `ictclub_website`
--

-- --------------------------------------------------------

--
-- Table structure for table `admins`
--

CREATE TABLE `admins` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `department_id` bigint(20) UNSIGNED NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `admins`
--

INSERT INTO `admins` (`id`, `user_id`, `department_id`, `created_at`, `updated_at`) VALUES
(2, 1, 35, '2024-06-17 10:38:47', '2024-06-17 10:38:47'),
(7, 2, 1, '2024-06-17 11:54:30', '2024-06-17 11:54:30');

-- --------------------------------------------------------

--
-- Table structure for table `comments`
--

CREATE TABLE `comments` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `fullname` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `category` varchar(255) NOT NULL,
  `message` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `departments`
--

CREATE TABLE `departments` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `dept_name` varchar(255) NOT NULL,
  `dept_description` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `departments`
--

INSERT INTO `departments` (`id`, `dept_name`, `dept_description`, `created_at`, `updated_at`) VALUES
(1, 'programming', 'this department is delicated to programming related stuffs', '2024-02-16 10:32:45', '2024-02-16 10:32:45'),
(32, 'graphics designing', 'learn and get hands on activities to the world of creativity and illustration using designing tools such as adobe master collection', '2024-02-20 16:17:54', '2024-02-20 16:17:54'),
(34, 'cyber security', 'cyber security', NULL, NULL),
(35, 'root', 'root', '2024-02-15 16:03:23', NULL),
(37, 'networking', 'networking', '2024-03-01 08:54:27', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `events`
--

CREATE TABLE `events` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `event_name` varchar(255) NOT NULL,
  `event_date` date NOT NULL,
  `image` varchar(255) NOT NULL,
  `event_description` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `events`
--

INSERT INTO `events` (`id`, `event_name`, `event_date`, `image`, `event_description`, `created_at`, `updated_at`) VALUES
(2, 'sytem launching', '2024-03-15', '1703806464.jpg', 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore non soluta deleniti tempore error\r\n     excepturi ullam assumenda qui doloribus quibusdam consequatur incidunt ipsa, odio beatae\r\n     provident repudiandae quasi quas iste?', '2024-03-06 15:43:40', '2024-03-06 15:43:40');

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '2014_10_12_000000_create_users_table', 1),
(2, '2014_10_12_100000_create_password_reset_tokens_table', 1),
(3, '2014_10_12_100000_create_password_resets_table', 1),
(4, '2019_08_19_000000_create_failed_jobs_table', 1),
(5, '2019_12_14_000001_create_personal_access_tokens_table', 1),
(6, '2023_12_27_054318_create_events_table', 1),
(7, '2023_12_27_101051_create_departments_table', 1),
(8, '2023_12_28_080848_add_profile_picture_to_users_table', 1),
(9, '2023_12_29_215743_create_resources_table', 1),
(10, '2024_01_07_151605_create_admins_table', 1),
(11, '2024_04_28_060915_create_payments_table', 2),
(12, '2024_05_07_154349_create_registration_numbers_table', 3),
(13, '2024_05_31_191835_create_comments_table', 4),
(14, '2024_06_20_060230_add_experation_date_to_payments_table', 5),
(15, '2024_07_06_091742_create_team_members_table', 6),
(16, '2024_07_09_051412_add_professionalism_to_team_members_table', 7),
(17, '2024_07_13_071026_add_user_id_to_resources_table', 8),
(18, '2024_07_18_034950_create_subscriptions_table', 9),
(19, '2024_11_30_203137_create_projects_table', 10);

-- --------------------------------------------------------

--
-- Table structure for table `password_resets`
--

CREATE TABLE `password_resets` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `payments`
--

CREATE TABLE `payments` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `payment_status` enum('active','inactive') DEFAULT NULL,
  `date_paid` datetime NOT NULL,
  `expiration_date` datetime DEFAULT NULL,
  `amount` decimal(10,2) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `payments`
--

INSERT INTO `payments` (`id`, `user_id`, `payment_status`, `date_paid`, `expiration_date`, `amount`, `created_at`, `updated_at`) VALUES
(2, 17, 'inactive', '2024-06-01 13:34:03', '2024-06-29 13:34:03', 2000.00, NULL, NULL),
(3, 3, 'active', '2024-06-17 00:00:00', '2024-06-18 00:00:00', 2000.00, '2024-06-20 09:41:44', '2024-06-20 09:41:44'),
(6, 10, 'active', '2024-06-25 00:00:00', '2024-06-29 00:00:00', 2000.00, '2024-06-25 17:50:02', '2024-06-25 17:50:02'),
(7, 13, 'active', '2024-06-25 00:00:00', '2024-06-25 00:00:00', 2000.00, '2024-06-25 17:51:21', '2024-06-25 17:51:21'),
(8, 9, 'active', '2024-06-25 00:00:00', '2025-06-11 00:00:00', 2000.00, '2024-06-25 17:56:43', '2024-06-25 17:56:43'),
(11, 17, 'active', '2024-06-30 00:00:00', '2024-07-01 00:00:00', 2000.00, '2024-06-30 09:57:18', '2024-06-30 09:57:18'),
(12, 17, 'active', '2024-06-30 00:00:00', '2024-06-30 00:00:00', 2000.00, '2024-06-30 10:04:38', '2024-06-30 10:04:38');

-- --------------------------------------------------------

--
-- Table structure for table `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `tokenable_type` varchar(255) NOT NULL,
  `tokenable_id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `token` varchar(64) NOT NULL,
  `abilities` text DEFAULT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `projects`
--

CREATE TABLE `projects` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `department_id` bigint(20) UNSIGNED DEFAULT NULL,
  `name` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `thumbnail` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `registration_numbers`
--

CREATE TABLE `registration_numbers` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `registration_number` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `registration_numbers`
--

INSERT INTO `registration_numbers` (`id`, `registration_number`, `created_at`, `updated_at`) VALUES
(1, 'T/DEG/2021/0990', '2024-05-07 21:35:49', NULL),
(2, 'T/DEG/2020/1111', '2024-05-07 19:20:53', '2024-05-07 19:20:53'),
(4, 'T/DEG/2020/1112', '2024-05-07 19:22:15', '2024-05-07 19:22:15'),
(5, 'T/DEG/2020/1113', '2024-05-07 19:22:15', '2024-05-07 19:22:15'),
(6, 'T/DEG/2020/112', '2024-05-09 02:41:34', '2024-05-09 02:41:34'),
(7, 'T/DEG/2020/1119', '2024-05-09 02:41:34', '2024-05-09 02:41:34'),
(10, 'T/DEG/2024/1111', '2024-06-02 19:31:22', '2024-06-02 19:31:22'),
(11, 'T/DEG/2021/1111', '2024-06-02 19:39:59', '2024-06-02 19:39:59'),
(12, 'T/DEG/2024/7890', '2024-06-02 19:49:22', '2024-06-02 19:49:22'),
(13, 'T/DEG/2022/0990', '2024-06-08 17:14:34', '2024-06-08 17:14:34'),
(14, 'T/DEG/2022/0991', '2024-06-08 17:16:27', '2024-06-08 17:16:27'),
(15, 'T/DEG/2022/0992', '2024-06-08 17:16:37', '2024-06-08 17:16:37'),
(16, 'T/DEG/2022/0993', '2024-06-08 17:16:46', '2024-06-08 17:16:46'),
(17, 'T/DEG/2022/0994', '2024-06-08 17:16:59', '2024-06-08 17:16:59'),
(18, 'T/DEG/2022/0995', '2024-06-08 17:17:06', '2024-06-08 17:17:06'),
(19, 'T/DEG/2022/0996', '2024-06-17 15:21:40', '2024-06-17 15:21:49'),
(20, 'T/DEG/2024/5555', NULL, NULL),
(21, 'T/DEG/2024/0555', '2024-07-26 05:32:24', '2024-07-26 05:32:24');

-- --------------------------------------------------------

--
-- Table structure for table `resources`
--

CREATE TABLE `resources` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `category` varchar(255) NOT NULL,
  `file_name` varchar(255) NOT NULL,
  `file_path` varchar(255) NOT NULL,
  `thumbnail` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `resources`
--

INSERT INTO `resources` (`id`, `user_id`, `title`, `description`, `category`, `file_name`, `file_path`, `thumbnail`, `created_at`, `updated_at`) VALUES
(1, 10, 'CSS CLASSESS', 'This resources for out today\'s class on css classess', 'programming', '1720856413_Mwecau ICT Club Registered Members (2).pdf', 'public/uploads/pdfs/1720856413_Mwecau ICT Club Registered Members (2).pdf', 'pdfLogo.jpeg', '2024-07-13 04:40:13', '2024-07-13 04:40:13'),
(2, 1, 'b', 'b', 'cyber security', '1732999888_ERICK G MANYASI CV.pdf', 'public/uploads/pdfs/1732999888_ERICK G MANYASI CV.pdf', 'fitness-id-design-template-c6cb3ced09464caac769bc249414781d_screen.jpg', '2024-11-30 17:51:28', '2024-11-30 17:51:28');

-- --------------------------------------------------------

--
-- Table structure for table `subscriptions`
--

CREATE TABLE `subscriptions` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `data` varchar(255) NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `team_members`
--

CREATE TABLE `team_members` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `title` varchar(255) NOT NULL,
  `professionalism` varchar(255) DEFAULT NULL,
  `email` varchar(255) NOT NULL,
  `x` varchar(255) DEFAULT NULL,
  `whatsApp` varchar(255) DEFAULT NULL,
  `facebook` varchar(255) DEFAULT NULL,
  `profile_image` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `team_members`
--

INSERT INTO `team_members` (`id`, `name`, `title`, `professionalism`, `email`, `x`, `whatsApp`, `facebook`, `profile_image`, `created_at`, `updated_at`) VALUES
(1, 'Sarah Jonas', 'Chief Secretary', 'Passionate about creating intuitive user experiences that inspire.', 'erickmanyasi@gmail.com', NULL, NULL, NULL, '1720774795_talk-7647863_640.png', '2024-07-06 07:19:55', '2024-10-19 08:22:34'),
(2, 'Mahunyemba Madata', 'chairperson', 'Passionate about creating intuitive user experiences that inspire.', 'code1@gmail.com', NULL, NULL, NULL, '1720774862_logo.png', '2024-07-06 07:49:03', '2024-10-19 08:21:33');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `department_id` bigint(20) UNSIGNED NOT NULL,
  `registration_number` varchar(255) NOT NULL,
  `fullname` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `course` varchar(255) NOT NULL,
  `category` varchar(255) NOT NULL,
  `usertype` enum('admin','user','root') NOT NULL DEFAULT 'user',
  `payment_status` enum('active','inactive') NOT NULL DEFAULT 'inactive',
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `profile_picture` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `department_id`, `registration_number`, `fullname`, `email`, `course`, `category`, `usertype`, `payment_status`, `email_verified_at`, `password`, `remember_token`, `created_at`, `updated_at`, `profile_picture`) VALUES
(1, 0, 'T/DEG/2021/0875', 'ERICK G. MANYASI', 'erickmanyasi5@gmail.com', 'BScCS', 'programming', 'admin', 'active', NULL, '$2y$12$JrdXgwEY57nBCm7kaurG7OB8Z5NHylDK0C9sSraOdQ.GF9noq29eO', NULL, '2024-02-16 10:20:08', '2024-06-17 10:38:47', NULL),
(2, 0, 'T/DEG/2021/0876', 'SULEIMAN RAMADHAN SHABAN', 'sulerm@gmail.com', 'Biology ICT', 'cyber security', 'admin', 'inactive', '2024-02-16 10:52:59', '$2y$12$P9/HOP.GZ5I.8H3GquhP5.kcfsPJ.LhsRv6.alsKDR9Ykq8QFOxye', NULL, '2024-02-16 10:38:29', '2024-10-19 07:53:46', NULL),
(3, 0, 'T/DEG/2021/0877', 'MARLYN JERRY', 'jerry@gmail.com', 'BScCS', 'programming', 'user', 'inactive', '2024-02-24 19:42:40', '$2y$12$uoZNUWODwRl4hn1fkpA8iuy7x//5gUDTSjsdwAXeXcj.sKKI0rUGO', NULL, '2024-02-24 16:40:26', '2024-06-20 09:43:12', '1710070531.png'),
(7, 0, 'T/DEG/2021/0891', 'winnie chami', 'chami@gmail.com', 'BAGEN', 'cyber security', 'user', 'inactive', NULL, '$2y$12$B.FozMenEbMgd6ucX93VrOmDGiv8rVH4mV4vDzjq6q7xS5l4Prj.W', NULL, '2024-03-03 04:58:42', '2024-07-07 10:45:11', NULL),
(9, 0, 'T/DEG/2021/0890', 'veronica swai', 'swai@gmail.com', 'BScCS', 'programming', 'user', 'inactive', '2024-07-13 06:32:13', '$2y$12$8yFjfqiAggdCczhZAchd5.hgd59I70eXupjhrcFVqwk2gJDUvax6i', NULL, '2024-06-02 10:44:21', '2024-07-08 03:41:16', '1710070531.png'),
(10, 0, 'T/DEG/2022/0990', 'jane john', 'jane@gmail.com', 'Biology ICT', 'graphics designing', 'user', 'active', NULL, '$2y$12$UAA7NRoSSGDL3Q/7kD6hOuM29BYLUfDwlPbyfxb3I7MOXf3gwLGXa', NULL, '2024-06-08 17:28:38', '2024-07-07 11:17:46', '1718516688.png'),
(11, 0, 'T/DEG/2022/0991', 'John Doe', 'johndoe@gmail.com', 'Chemistry ICT', 'graphics designing', 'user', 'inactive', NULL, '$2y$12$0TV/vFsQYgbPfSJlcc3.iuDliH03U4NicLJXhIwNt8P/P.XPE8DCm', NULL, '2024-06-08 18:54:37', '2024-07-07 11:17:54', NULL),
(12, 0, 'T/DEG/2022/0992', 'Taylor Otwel', 'otwel@gmail.com', 'BAGEN', 'graphics designing', 'user', 'inactive', NULL, '$2y$12$7VV/T/ijPRah1m18g5I9t.lcma97mzJY12Axumk.3YUSgyMQRNj66', NULL, '2024-06-08 18:59:29', '2024-07-07 11:18:02', NULL),
(13, 0, 'T/DEG/2022/0993', 'Joe Biden', 'biden@gmail.com', 'Chemistry ICT', 'cyber security', 'user', 'inactive', '2024-06-18 18:13:07', '$2y$12$2uIra.HmmM8c9vWyejhkP.8oKhxwFXMIMFnY9pNOH24Um/zDTFLhO', NULL, '2024-06-08 19:00:49', '2024-07-07 10:45:27', NULL),
(14, 0, 'T/DEG/2022/0994', 'Daniel  Temu', 'teme@gmail.com', 'BAGEN', 'graphics designing', 'user', 'inactive', NULL, '$2y$12$BxMENZwpO1KXHdHrVh1jperJju9tlY2GP850BWd.dFBXPYRsLgCUy', NULL, '2024-06-08 19:01:50', '2024-07-07 11:18:11', NULL),
(16, 0, 'T/DEG/2022/0996', 'code12345678', 'ergm5@gmail.com', 'BAGEN', 'programming', 'user', 'inactive', '2024-06-23 08:23:35', '$2y$12$TgU8L.nqhpY/9EKluFV/3ucMon0.u77cN05wMQP6D4IKd1mqxlQhm', 'cUBIcfI1t9FX72Ze3DyS09IhHwKk4PCGacdDqpG7QJnyKfJSwVz5A6Ggtqd7', '2024-06-15 11:01:25', '2024-06-15 12:19:51', NULL),
(17, 0, 'T/DEG/2022/0995', 'Victor Pallangyo', 'pallangyo@gmail.com', 'Chemistry ICT', 'cyber security', 'user', 'inactive', '2024-06-16 08:25:26', '$2y$12$yi.0RXZNt4yJu8yja.pyo.1ODqyGLsHxkOAnrfnue2jh0FHVg7ab6', NULL, '2024-06-16 04:09:46', '2024-07-07 10:45:37', NULL),
(24, 0, 'T/DEG/2024/5555', 'emailTesting', 'godfrey_erick@yahoo.com', 'BScCS', 'programming', 'user', 'inactive', NULL, '$2y$12$ERIBySniff35DLne2ebWy.4DJsS0Lm63hTlz.dtQVPPX2EeRfy4iW', NULL, '2024-07-25 11:52:06', '2024-07-25 11:52:06', NULL);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `admins`
--
ALTER TABLE `admins`
  ADD PRIMARY KEY (`id`),
  ADD KEY `admins_department_id_foreign` (`department_id`),
  ADD KEY `admins_user_id_foreign` (`user_id`);

--
-- Indexes for table `comments`
--
ALTER TABLE `comments`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `departments`
--
ALTER TABLE `departments`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `departments_dept_name_unique` (`dept_name`);

--
-- Indexes for table `events`
--
ALTER TABLE `events`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `password_resets`
--
ALTER TABLE `password_resets`
  ADD KEY `password_resets_email_index` (`email`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `payments`
--
ALTER TABLE `payments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `payments_user_id_foreign` (`user_id`);

--
-- Indexes for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`);

--
-- Indexes for table `projects`
--
ALTER TABLE `projects`
  ADD PRIMARY KEY (`id`),
  ADD KEY `projects_department_id_foreign` (`department_id`);

--
-- Indexes for table `registration_numbers`
--
ALTER TABLE `registration_numbers`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `resources`
--
ALTER TABLE `resources`
  ADD PRIMARY KEY (`id`),
  ADD KEY `resources_user_id_foreign` (`user_id`);

--
-- Indexes for table `subscriptions`
--
ALTER TABLE `subscriptions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `subscriptions_user_id_foreign` (`user_id`);

--
-- Indexes for table `team_members`
--
ALTER TABLE `team_members`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `team_members_email_unique` (`email`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_registration_number_unique` (`registration_number`),
  ADD UNIQUE KEY `users_email_unique` (`email`),
  ADD KEY `users_department_id_foreign` (`department_id`) USING BTREE;

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `admins`
--
ALTER TABLE `admins`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `comments`
--
ALTER TABLE `comments`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `departments`
--
ALTER TABLE `departments`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=39;

--
-- AUTO_INCREMENT for table `events`
--
ALTER TABLE `events`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT for table `payments`
--
ALTER TABLE `payments`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `projects`
--
ALTER TABLE `projects`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `registration_numbers`
--
ALTER TABLE `registration_numbers`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;

--
-- AUTO_INCREMENT for table `resources`
--
ALTER TABLE `resources`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `subscriptions`
--
ALTER TABLE `subscriptions`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `team_members`
--
ALTER TABLE `team_members`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `admins`
--
ALTER TABLE `admins`
  ADD CONSTRAINT `admins_department_id_foreign` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `admins_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `payments`
--
ALTER TABLE `payments`
  ADD CONSTRAINT `payments_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `projects`
--
ALTER TABLE `projects`
  ADD CONSTRAINT `projects_department_id_foreign` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `resources`
--
ALTER TABLE `resources`
  ADD CONSTRAINT `resources_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `subscriptions`
--
ALTER TABLE `subscriptions`
  ADD CONSTRAINT `subscriptions_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
