-- CreateTable
CREATE TABLE `News` (
    `id` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(191) NOT NULL,
    `titleJa` VARCHAR(191) NOT NULL,
    `titleZhCn` VARCHAR(191) NULL,
    `summaryJa` VARCHAR(191) NOT NULL,
    `summaryZhCn` VARCHAR(191) NULL,
    `bodyJa` TEXT NOT NULL,
    `bodyZhCn` TEXT NULL,
    `coverImageUrl` VARCHAR(191) NULL,
    `categoryJa` VARCHAR(191) NULL,
    `categoryZhCn` VARCHAR(191) NULL,
    `status` ENUM('DRAFT', 'PUBLISHED', 'ARCHIVED') NOT NULL DEFAULT 'DRAFT',
    `publishedAt` DATETIME(3) NULL,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `News_slug_key`(`slug`),
    INDEX `News_status_publishedAt_idx`(`status`, `publishedAt`),
    INDEX `News_sortOrder_updatedAt_idx`(`sortOrder`, `updatedAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Concept` (
    `id` VARCHAR(191) NOT NULL,
    `internalName` VARCHAR(191) NOT NULL,
    `titleJa` VARCHAR(191) NOT NULL,
    `titleZhCn` VARCHAR(191) NULL,
    `subtitleJa` VARCHAR(191) NULL,
    `subtitleZhCn` VARCHAR(191) NULL,
    `bodyJa` TEXT NOT NULL,
    `bodyZhCn` TEXT NULL,
    `imageUrl` VARCHAR(191) NULL,
    `bullet1Ja` VARCHAR(191) NULL,
    `bullet1ZhCn` VARCHAR(191) NULL,
    `bullet2Ja` VARCHAR(191) NULL,
    `bullet2ZhCn` VARCHAR(191) NULL,
    `bullet3Ja` VARCHAR(191) NULL,
    `bullet3ZhCn` VARCHAR(191) NULL,
    `ctaLabelJa` VARCHAR(191) NULL,
    `ctaLabelZhCn` VARCHAR(191) NULL,
    `ctaLink` VARCHAR(191) NULL,
    `status` ENUM('DRAFT', 'PUBLISHED', 'ARCHIVED') NOT NULL DEFAULT 'DRAFT',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `Concept_status_updatedAt_idx`(`status`, `updatedAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Box` (
    `id` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(191) NOT NULL,
    `titleJa` VARCHAR(191) NOT NULL,
    `titleZhCn` VARCHAR(191) NULL,
    `shortTitleJa` VARCHAR(191) NULL,
    `shortTitleZhCn` VARCHAR(191) NULL,
    `issueLabelJa` VARCHAR(191) NULL,
    `issueLabelZhCn` VARCHAR(191) NULL,
    `themeLabelJa` VARCHAR(191) NULL,
    `themeLabelZhCn` VARCHAR(191) NULL,
    `summaryJa` VARCHAR(191) NOT NULL,
    `summaryZhCn` VARCHAR(191) NULL,
    `descriptionJa` TEXT NOT NULL,
    `descriptionZhCn` TEXT NULL,
    `coverImageUrl` VARCHAR(191) NULL,
    `heroImageUrl` VARCHAR(191) NULL,
    `regionNameJa` VARCHAR(191) NULL,
    `regionNameZhCn` VARCHAR(191) NULL,
    `status` ENUM('DRAFT', 'PUBLISHED', 'ARCHIVED') NOT NULL DEFAULT 'DRAFT',
    `availableFrom` DATETIME(3) NULL,
    `availableTo` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Box_slug_key`(`slug`),
    INDEX `Box_status_availableFrom_availableTo_idx`(`status`, `availableFrom`, `availableTo`),
    INDEX `Box_updatedAt_idx`(`updatedAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `BoxHomeOverride` (
    `id` VARCHAR(191) NOT NULL,
    `boxId` VARCHAR(191) NOT NULL,
    `homeBadgeJa` VARCHAR(191) NULL,
    `homeBadgeZhCn` VARCHAR(191) NULL,
    `homeTitleJa` VARCHAR(191) NULL,
    `homeTitleZhCn` VARCHAR(191) NULL,
    `homeSubtitleJa` VARCHAR(191) NULL,
    `homeSubtitleZhCn` VARCHAR(191) NULL,
    `homeSummaryJa` TEXT NULL,
    `homeSummaryZhCn` TEXT NULL,
    `primaryCtaLabelJa` VARCHAR(191) NULL,
    `primaryCtaLabelZhCn` VARCHAR(191) NULL,
    `primaryCtaLink` VARCHAR(191) NULL,
    `secondaryCtaLabelJa` VARCHAR(191) NULL,
    `secondaryCtaLabelZhCn` VARCHAR(191) NULL,
    `secondaryCtaLink` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `BoxHomeOverride_boxId_key`(`boxId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Sake` (
    `id` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(191) NOT NULL,
    `nameJa` VARCHAR(191) NOT NULL,
    `nameZhCn` VARCHAR(191) NULL,
    `breweryNameJa` VARCHAR(191) NULL,
    `breweryNameZhCn` VARCHAR(191) NULL,
    `regionNameJa` VARCHAR(191) NULL,
    `regionNameZhCn` VARCHAR(191) NULL,
    `typeLabelJa` VARCHAR(191) NULL,
    `typeLabelZhCn` VARCHAR(191) NULL,
    `flavorNotesJa` TEXT NULL,
    `flavorNotesZhCn` TEXT NULL,
    `pairingNotesJa` TEXT NULL,
    `pairingNotesZhCn` TEXT NULL,
    `descriptionJa` TEXT NOT NULL,
    `descriptionZhCn` TEXT NULL,
    `imageUrl` VARCHAR(191) NULL,
    `status` ENUM('DRAFT', 'PUBLISHED', 'ARCHIVED') NOT NULL DEFAULT 'DRAFT',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Sake_slug_key`(`slug`),
    INDEX `Sake_status_updatedAt_idx`(`status`, `updatedAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `RecipeCard` (
    `id` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(191) NOT NULL,
    `titleJa` VARCHAR(191) NOT NULL,
    `titleZhCn` VARCHAR(191) NULL,
    `summaryJa` VARCHAR(191) NOT NULL,
    `summaryZhCn` VARCHAR(191) NULL,
    `descriptionJa` TEXT NOT NULL,
    `descriptionZhCn` TEXT NULL,
    `coverImageUrl` VARCHAR(191) NULL,
    `dishNameJa` VARCHAR(191) NULL,
    `dishNameZhCn` VARCHAR(191) NULL,
    `regionNameJa` VARCHAR(191) NULL,
    `regionNameZhCn` VARCHAR(191) NULL,
    `qrLabelJa` VARCHAR(191) NULL,
    `qrLabelZhCn` VARCHAR(191) NULL,
    `status` ENUM('DRAFT', 'PUBLISHED', 'ARCHIVED') NOT NULL DEFAULT 'DRAFT',
    `primaryVideoId` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `RecipeCard_slug_key`(`slug`),
    INDEX `RecipeCard_status_updatedAt_idx`(`status`, `updatedAt`),
    INDEX `RecipeCard_primaryVideoId_idx`(`primaryVideoId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `VideoContent` (
    `id` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(191) NOT NULL,
    `titleJa` VARCHAR(191) NOT NULL,
    `titleZhCn` VARCHAR(191) NULL,
    `summaryJa` VARCHAR(191) NOT NULL,
    `summaryZhCn` VARCHAR(191) NULL,
    `bodyJa` TEXT NOT NULL,
    `bodyZhCn` TEXT NULL,
    `youtubeUrl` VARCHAR(191) NOT NULL,
    `youtubeVideoId` VARCHAR(191) NOT NULL,
    `thumbnailMode` ENUM('YOUTUBE_DEFAULT', 'CUSTOM_URL') NOT NULL DEFAULT 'YOUTUBE_DEFAULT',
    `thumbnailUrl` VARCHAR(191) NULL,
    `ctaLabelJa` VARCHAR(191) NULL,
    `ctaLabelZhCn` VARCHAR(191) NULL,
    `ctaHref` VARCHAR(191) NULL,
    `pairingNotesJa` TEXT NULL,
    `pairingNotesZhCn` TEXT NULL,
    `storyThemeJa` VARCHAR(191) NULL,
    `storyThemeZhCn` VARCHAR(191) NULL,
    `qrGuidanceJa` VARCHAR(191) NULL,
    `qrGuidanceZhCn` VARCHAR(191) NULL,
    `visibility` ENUM('PUBLIC', 'UNLISTED_FUTURE_MEMBER') NOT NULL DEFAULT 'PUBLIC',
    `status` ENUM('DRAFT', 'PUBLISHED', 'ARCHIVED') NOT NULL DEFAULT 'DRAFT',
    `isFeatured` BOOLEAN NOT NULL DEFAULT false,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `publishedAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `VideoContent_slug_key`(`slug`),
    INDEX `VideoContent_status_visibility_publishedAt_idx`(`status`, `visibility`, `publishedAt`),
    INDEX `VideoContent_isFeatured_sortOrder_idx`(`isFeatured`, `sortOrder`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `BoxSake` (
    `id` VARCHAR(191) NOT NULL,
    `boxId` VARCHAR(191) NOT NULL,
    `sakeId` VARCHAR(191) NOT NULL,
    `isPrimary` BOOLEAN NOT NULL DEFAULT false,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `BoxSake_boxId_sortOrder_idx`(`boxId`, `sortOrder`),
    INDEX `BoxSake_sakeId_idx`(`sakeId`),
    UNIQUE INDEX `BoxSake_boxId_sakeId_key`(`boxId`, `sakeId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `BoxRecipe` (
    `id` VARCHAR(191) NOT NULL,
    `boxId` VARCHAR(191) NOT NULL,
    `recipeId` VARCHAR(191) NOT NULL,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `BoxRecipe_boxId_sortOrder_idx`(`boxId`, `sortOrder`),
    INDEX `BoxRecipe_recipeId_idx`(`recipeId`),
    UNIQUE INDEX `BoxRecipe_boxId_recipeId_key`(`boxId`, `recipeId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `BoxVideo` (
    `id` VARCHAR(191) NOT NULL,
    `boxId` VARCHAR(191) NOT NULL,
    `videoId` VARCHAR(191) NOT NULL,
    `isPrimary` BOOLEAN NOT NULL DEFAULT false,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `BoxVideo_boxId_sortOrder_idx`(`boxId`, `sortOrder`),
    INDEX `BoxVideo_videoId_idx`(`videoId`),
    UNIQUE INDEX `BoxVideo_boxId_videoId_key`(`boxId`, `videoId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `HomeSettings` (
    `id` VARCHAR(191) NOT NULL,
    `heroKickerJa` VARCHAR(191) NOT NULL,
    `heroKickerZhCn` VARCHAR(191) NULL,
    `heroTitleJa` VARCHAR(191) NOT NULL,
    `heroTitleZhCn` VARCHAR(191) NULL,
    `heroDescriptionJa` TEXT NOT NULL,
    `heroDescriptionZhCn` TEXT NULL,
    `heroPrimaryCtaLabelJa` VARCHAR(191) NOT NULL,
    `heroPrimaryCtaLabelZhCn` VARCHAR(191) NULL,
    `heroPrimaryCtaHref` VARCHAR(191) NOT NULL,
    `heroSecondaryCtaLabelJa` VARCHAR(191) NOT NULL,
    `heroSecondaryCtaLabelZhCn` VARCHAR(191) NULL,
    `heroSecondaryCtaHref` VARCHAR(191) NOT NULL,
    `heroNoticeJa` VARCHAR(191) NOT NULL,
    `heroNoticeZhCn` VARCHAR(191) NULL,
    `heroStat1ValueJa` VARCHAR(191) NULL,
    `heroStat1ValueZhCn` VARCHAR(191) NULL,
    `heroStat1LabelJa` VARCHAR(191) NULL,
    `heroStat1LabelZhCn` VARCHAR(191) NULL,
    `heroStat2ValueJa` VARCHAR(191) NULL,
    `heroStat2ValueZhCn` VARCHAR(191) NULL,
    `heroStat2LabelJa` VARCHAR(191) NULL,
    `heroStat2LabelZhCn` VARCHAR(191) NULL,
    `heroStat3ValueJa` VARCHAR(191) NULL,
    `heroStat3ValueZhCn` VARCHAR(191) NULL,
    `heroStat3LabelJa` VARCHAR(191) NULL,
    `heroStat3LabelZhCn` VARCHAR(191) NULL,
    `featuredVideoKickerJa` VARCHAR(191) NULL,
    `featuredVideoKickerZhCn` VARCHAR(191) NULL,
    `featuredVideoTitleJa` VARCHAR(191) NULL,
    `featuredVideoTitleZhCn` VARCHAR(191) NULL,
    `featuredVideoDescriptionJa` TEXT NULL,
    `featuredVideoDescriptionZhCn` TEXT NULL,
    `featuredVideoCtaLabelJa` VARCHAR(191) NULL,
    `featuredVideoCtaLabelZhCn` VARCHAR(191) NULL,
    `featuredVideoCtaHref` VARCHAR(191) NULL,
    `finalCtaKickerJa` VARCHAR(191) NULL,
    `finalCtaKickerZhCn` VARCHAR(191) NULL,
    `finalCtaTitleJa` VARCHAR(191) NULL,
    `finalCtaTitleZhCn` VARCHAR(191) NULL,
    `finalCtaDescriptionJa` TEXT NULL,
    `finalCtaDescriptionZhCn` TEXT NULL,
    `finalPrimaryCtaLabelJa` VARCHAR(191) NULL,
    `finalPrimaryCtaLabelZhCn` VARCHAR(191) NULL,
    `finalPrimaryCtaHref` VARCHAR(191) NULL,
    `finalSecondaryCtaLabelJa` VARCHAR(191) NULL,
    `finalSecondaryCtaLabelZhCn` VARCHAR(191) NULL,
    `finalSecondaryCtaHref` VARCHAR(191) NULL,
    `featuredNewsMode` ENUM('LATEST', 'MANUAL') NOT NULL DEFAULT 'LATEST',
    `activeConceptId` VARCHAR(191) NULL,
    `featuredBoxId` VARCHAR(191) NULL,
    `featuredVideoId` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `HomeSettings_activeConceptId_idx`(`activeConceptId`),
    INDEX `HomeSettings_featuredBoxId_idx`(`featuredBoxId`),
    INDEX `HomeSettings_featuredVideoId_idx`(`featuredVideoId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `HomeFeaturedNews` (
    `id` VARCHAR(191) NOT NULL,
    `homeSettingsId` VARCHAR(191) NOT NULL,
    `newsId` VARCHAR(191) NOT NULL,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `HomeFeaturedNews_homeSettingsId_sortOrder_idx`(`homeSettingsId`, `sortOrder`),
    UNIQUE INDEX `HomeFeaturedNews_homeSettingsId_newsId_key`(`homeSettingsId`, `newsId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `HomeRecommendedBox` (
    `id` VARCHAR(191) NOT NULL,
    `homeSettingsId` VARCHAR(191) NOT NULL,
    `boxId` VARCHAR(191) NOT NULL,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `HomeRecommendedBox_homeSettingsId_sortOrder_idx`(`homeSettingsId`, `sortOrder`),
    UNIQUE INDEX `HomeRecommendedBox_homeSettingsId_boxId_key`(`homeSettingsId`, `boxId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `BoxHomeOverride` ADD CONSTRAINT `BoxHomeOverride_boxId_fkey` FOREIGN KEY (`boxId`) REFERENCES `Box`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `RecipeCard` ADD CONSTRAINT `RecipeCard_primaryVideoId_fkey` FOREIGN KEY (`primaryVideoId`) REFERENCES `VideoContent`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `BoxSake` ADD CONSTRAINT `BoxSake_boxId_fkey` FOREIGN KEY (`boxId`) REFERENCES `Box`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `BoxSake` ADD CONSTRAINT `BoxSake_sakeId_fkey` FOREIGN KEY (`sakeId`) REFERENCES `Sake`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `BoxRecipe` ADD CONSTRAINT `BoxRecipe_boxId_fkey` FOREIGN KEY (`boxId`) REFERENCES `Box`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `BoxRecipe` ADD CONSTRAINT `BoxRecipe_recipeId_fkey` FOREIGN KEY (`recipeId`) REFERENCES `RecipeCard`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `BoxVideo` ADD CONSTRAINT `BoxVideo_boxId_fkey` FOREIGN KEY (`boxId`) REFERENCES `Box`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `BoxVideo` ADD CONSTRAINT `BoxVideo_videoId_fkey` FOREIGN KEY (`videoId`) REFERENCES `VideoContent`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `HomeSettings` ADD CONSTRAINT `HomeSettings_activeConceptId_fkey` FOREIGN KEY (`activeConceptId`) REFERENCES `Concept`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `HomeSettings` ADD CONSTRAINT `HomeSettings_featuredBoxId_fkey` FOREIGN KEY (`featuredBoxId`) REFERENCES `Box`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `HomeSettings` ADD CONSTRAINT `HomeSettings_featuredVideoId_fkey` FOREIGN KEY (`featuredVideoId`) REFERENCES `VideoContent`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `HomeFeaturedNews` ADD CONSTRAINT `HomeFeaturedNews_homeSettingsId_fkey` FOREIGN KEY (`homeSettingsId`) REFERENCES `HomeSettings`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `HomeFeaturedNews` ADD CONSTRAINT `HomeFeaturedNews_newsId_fkey` FOREIGN KEY (`newsId`) REFERENCES `News`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `HomeRecommendedBox` ADD CONSTRAINT `HomeRecommendedBox_homeSettingsId_fkey` FOREIGN KEY (`homeSettingsId`) REFERENCES `HomeSettings`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `HomeRecommendedBox` ADD CONSTRAINT `HomeRecommendedBox_boxId_fkey` FOREIGN KEY (`boxId`) REFERENCES `Box`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

