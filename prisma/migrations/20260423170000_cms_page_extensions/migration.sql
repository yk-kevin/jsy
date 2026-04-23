-- CreateTable
CREATE TABLE `ServicePageContent` (
    `id` VARCHAR(191) NOT NULL,
    `status` ENUM('DRAFT', 'PUBLISHED', 'ARCHIVED') NOT NULL DEFAULT 'DRAFT',
    `heroKickerJa` VARCHAR(191) NOT NULL,
    `heroKickerZhCn` VARCHAR(191) NULL,
    `heroTitleJa` VARCHAR(191) NOT NULL,
    `heroTitleZhCn` VARCHAR(191) NULL,
    `heroSubtitleJa` VARCHAR(191) NULL,
    `heroSubtitleZhCn` VARCHAR(191) NULL,
    `heroImageUrl` VARCHAR(191) NULL,
    `shortIntroJa` TEXT NOT NULL,
    `shortIntroZhCn` TEXT NULL,
    `compositionTitleJa` VARCHAR(191) NOT NULL,
    `compositionTitleZhCn` VARCHAR(191) NULL,
    `compositionLeadJa` TEXT NULL,
    `compositionLeadZhCn` TEXT NULL,
    `compositionItems` JSON NOT NULL,
    `flowTitleJa` VARCHAR(191) NOT NULL,
    `flowTitleZhCn` VARCHAR(191) NULL,
    `flowLeadJa` TEXT NULL,
    `flowLeadZhCn` TEXT NULL,
    `flowSteps` JSON NOT NULL,
    `mechanismTitleJa` VARCHAR(191) NOT NULL,
    `mechanismTitleZhCn` VARCHAR(191) NULL,
    `mechanismLeadJa` TEXT NULL,
    `mechanismLeadZhCn` TEXT NULL,
    `mechanismItems` JSON NOT NULL,
    `ctaTitleJa` VARCHAR(191) NULL,
    `ctaTitleZhCn` VARCHAR(191) NULL,
    `ctaDescriptionJa` TEXT NULL,
    `ctaDescriptionZhCn` TEXT NULL,
    `primaryCtaLabelJa` VARCHAR(191) NULL,
    `primaryCtaLabelZhCn` VARCHAR(191) NULL,
    `primaryCtaHref` VARCHAR(191) NULL,
    `secondaryCtaLabelJa` VARCHAR(191) NULL,
    `secondaryCtaLabelZhCn` VARCHAR(191) NULL,
    `secondaryCtaHref` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `ServicePageContent_status_updatedAt_idx`(`status`, `updatedAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ExperiencePageContent` (
    `id` VARCHAR(191) NOT NULL,
    `status` ENUM('DRAFT', 'PUBLISHED', 'ARCHIVED') NOT NULL DEFAULT 'DRAFT',
    `heroKickerJa` VARCHAR(191) NOT NULL,
    `heroKickerZhCn` VARCHAR(191) NULL,
    `heroTitleJa` VARCHAR(191) NOT NULL,
    `heroTitleZhCn` VARCHAR(191) NULL,
    `heroSubtitleJa` VARCHAR(191) NULL,
    `heroSubtitleZhCn` VARCHAR(191) NULL,
    `heroImageUrl` VARCHAR(191) NULL,
    `shortIntroJa` TEXT NOT NULL,
    `shortIntroZhCn` TEXT NULL,
    `unboxingTitleJa` VARCHAR(191) NOT NULL,
    `unboxingTitleZhCn` VARCHAR(191) NULL,
    `unboxingLeadJa` TEXT NULL,
    `unboxingLeadZhCn` TEXT NULL,
    `unboxingItems` JSON NOT NULL,
    `recipeCardTitleJa` VARCHAR(191) NOT NULL,
    `recipeCardTitleZhCn` VARCHAR(191) NULL,
    `recipeCardLeadJa` TEXT NULL,
    `recipeCardLeadZhCn` TEXT NULL,
    `recipeCardItems` JSON NOT NULL,
    `videoLinkTitleJa` VARCHAR(191) NOT NULL,
    `videoLinkTitleZhCn` VARCHAR(191) NULL,
    `videoLinkLeadJa` TEXT NULL,
    `videoLinkLeadZhCn` TEXT NULL,
    `videoLinkItems` JSON NOT NULL,
    `pairingTitleJa` VARCHAR(191) NOT NULL,
    `pairingTitleZhCn` VARCHAR(191) NULL,
    `pairingLeadJa` TEXT NULL,
    `pairingLeadZhCn` TEXT NULL,
    `pairingItems` JSON NOT NULL,
    `cultureTitleJa` VARCHAR(191) NOT NULL,
    `cultureTitleZhCn` VARCHAR(191) NULL,
    `cultureLeadJa` TEXT NULL,
    `cultureLeadZhCn` TEXT NULL,
    `cultureItems` JSON NOT NULL,
    `ctaTitleJa` VARCHAR(191) NULL,
    `ctaTitleZhCn` VARCHAR(191) NULL,
    `ctaDescriptionJa` TEXT NULL,
    `ctaDescriptionZhCn` TEXT NULL,
    `primaryCtaLabelJa` VARCHAR(191) NULL,
    `primaryCtaLabelZhCn` VARCHAR(191) NULL,
    `primaryCtaHref` VARCHAR(191) NULL,
    `secondaryCtaLabelJa` VARCHAR(191) NULL,
    `secondaryCtaLabelZhCn` VARCHAR(191) NULL,
    `secondaryCtaHref` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `ExperiencePageContent_status_updatedAt_idx`(`status`, `updatedAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `VideoPageSettings` (
    `id` VARCHAR(191) NOT NULL,
    `status` ENUM('DRAFT', 'PUBLISHED', 'ARCHIVED') NOT NULL DEFAULT 'DRAFT',
    `heroKickerJa` VARCHAR(191) NOT NULL,
    `heroKickerZhCn` VARCHAR(191) NULL,
    `heroTitleJa` VARCHAR(191) NOT NULL,
    `heroTitleZhCn` VARCHAR(191) NULL,
    `heroDescriptionJa` TEXT NOT NULL,
    `heroDescriptionZhCn` TEXT NULL,
    `featuredSectionTitleJa` VARCHAR(191) NULL,
    `featuredSectionTitleZhCn` VARCHAR(191) NULL,
    `featuredSectionDescriptionJa` TEXT NULL,
    `featuredSectionDescriptionZhCn` TEXT NULL,
    `listSectionTitleJa` VARCHAR(191) NULL,
    `listSectionTitleZhCn` VARCHAR(191) NULL,
    `listSectionDescriptionJa` TEXT NULL,
    `listSectionDescriptionZhCn` TEXT NULL,
    `recipeSectionTitleJa` VARCHAR(191) NULL,
    `recipeSectionTitleZhCn` VARCHAR(191) NULL,
    `recipeSectionDescriptionJa` TEXT NULL,
    `recipeSectionDescriptionZhCn` TEXT NULL,
    `bottomPrimaryCtaLabelJa` VARCHAR(191) NULL,
    `bottomPrimaryCtaLabelZhCn` VARCHAR(191) NULL,
    `bottomPrimaryCtaHref` VARCHAR(191) NULL,
    `bottomSecondaryCtaLabelJa` VARCHAR(191) NULL,
    `bottomSecondaryCtaLabelZhCn` VARCHAR(191) NULL,
    `bottomSecondaryCtaHref` VARCHAR(191) NULL,
    `featuredVideoId` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `VideoPageSettings_featuredVideoId_key`(`featuredVideoId`),
    INDEX `VideoPageSettings_status_updatedAt_idx`(`status`, `updatedAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `VideoPageFeaturedItem` (
    `id` VARCHAR(191) NOT NULL,
    `videoPageSettingsId` VARCHAR(191) NOT NULL,
    `videoId` VARCHAR(191) NOT NULL,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `VideoPageFeaturedItem_videoPageSettingsId_sortOrder_idx`(`videoPageSettingsId`, `sortOrder`),
    INDEX `VideoPageFeaturedItem_videoId_idx`(`videoId`),
    UNIQUE INDEX `VideoPageFeaturedItem_videoPageSettingsId_videoId_key`(`videoPageSettingsId`, `videoId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `FaqPageContent` (
    `id` VARCHAR(191) NOT NULL,
    `status` ENUM('DRAFT', 'PUBLISHED', 'ARCHIVED') NOT NULL DEFAULT 'DRAFT',
    `heroKickerJa` VARCHAR(191) NOT NULL,
    `heroKickerZhCn` VARCHAR(191) NULL,
    `heroTitleJa` VARCHAR(191) NOT NULL,
    `heroTitleZhCn` VARCHAR(191) NULL,
    `heroDescriptionJa` TEXT NULL,
    `heroDescriptionZhCn` TEXT NULL,
    `categoryNavTitleJa` VARCHAR(191) NULL,
    `categoryNavTitleZhCn` VARCHAR(191) NULL,
    `listTitleJa` VARCHAR(191) NULL,
    `listTitleZhCn` VARCHAR(191) NULL,
    `listDescriptionJa` TEXT NULL,
    `listDescriptionZhCn` TEXT NULL,
    `homeSectionKickerJa` VARCHAR(191) NULL,
    `homeSectionKickerZhCn` VARCHAR(191) NULL,
    `homeSectionTitleJa` VARCHAR(191) NULL,
    `homeSectionTitleZhCn` VARCHAR(191) NULL,
    `homeSectionDescriptionJa` TEXT NULL,
    `homeSectionDescriptionZhCn` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `FaqPageContent_status_updatedAt_idx`(`status`, `updatedAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `FaqItem` (
    `id` VARCHAR(191) NOT NULL,
    `questionJa` VARCHAR(191) NOT NULL,
    `questionZhCn` VARCHAR(191) NULL,
    `answerJa` TEXT NOT NULL,
    `answerZhCn` TEXT NULL,
    `category` VARCHAR(191) NOT NULL,
    `status` ENUM('DRAFT', 'PUBLISHED', 'ARCHIVED') NOT NULL DEFAULT 'DRAFT',
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `featured` BOOLEAN NOT NULL DEFAULT false,
    `showOnHome` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `FaqItem_status_sortOrder_updatedAt_idx`(`status`, `sortOrder`, `updatedAt`),
    INDEX `FaqItem_category_status_sortOrder_idx`(`category`, `status`, `sortOrder`),
    INDEX `FaqItem_showOnHome_featured_status_idx`(`showOnHome`, `featured`, `status`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `VideoPlayStat` (
    `id` VARCHAR(191) NOT NULL,
    `videoId` VARCHAR(191) NOT NULL,
    `playCount` INTEGER NOT NULL DEFAULT 0,
    `lastPlayedAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `VideoPlayStat_videoId_key`(`videoId`),
    INDEX `VideoPlayStat_lastPlayedAt_idx`(`lastPlayedAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `VideoPageSettings` ADD CONSTRAINT `VideoPageSettings_featuredVideoId_fkey` FOREIGN KEY (`featuredVideoId`) REFERENCES `VideoContent`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `VideoPageFeaturedItem` ADD CONSTRAINT `VideoPageFeaturedItem_videoPageSettingsId_fkey` FOREIGN KEY (`videoPageSettingsId`) REFERENCES `VideoPageSettings`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `VideoPageFeaturedItem` ADD CONSTRAINT `VideoPageFeaturedItem_videoId_fkey` FOREIGN KEY (`videoId`) REFERENCES `VideoContent`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `VideoPlayStat` ADD CONSTRAINT `VideoPlayStat_videoId_fkey` FOREIGN KEY (`videoId`) REFERENCES `VideoContent`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
