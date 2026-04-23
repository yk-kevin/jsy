-- CreateTable
CREATE TABLE `User` (
    `id` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `passwordHash` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NULL,
    `nickname` VARCHAR(191) NULL,
    `displayName` VARCHAR(191) NULL,
    `phone` VARCHAR(191) NULL,
    `lastLoginAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `User_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ContactSubmission` (
    `id` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NULL,
    `name` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `category` VARCHAR(191) NOT NULL,
    `company` VARCHAR(191) NULL,
    `phone` VARCHAR(191) NULL,
    `message` VARCHAR(191) NOT NULL,
    `source` VARCHAR(191) NULL,
    `sourcePage` VARCHAR(191) NULL,
    `locale` VARCHAR(191) NULL,
    `status` ENUM('NEW', 'IN_PROGRESS', 'RESPONDED', 'CLOSED') NOT NULL DEFAULT 'NEW',
    `crmSyncStatus` ENUM('NOT_SYNCED', 'PENDING', 'SYNCED', 'FAILED') NOT NULL DEFAULT 'NOT_SYNCED',
    `crmExternalId` VARCHAR(191) NULL,
    `crmLastAttemptAt` DATETIME(3) NULL,
    `crmSyncedAt` DATETIME(3) NULL,
    `handledAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `ContactSubmission_userId_createdAt_idx`(`userId`, `createdAt`),
    INDEX `ContactSubmission_email_createdAt_idx`(`email`, `createdAt`),
    INDEX `ContactSubmission_status_createdAt_idx`(`status`, `createdAt`),
    INDEX `ContactSubmission_crmSyncStatus_createdAt_idx`(`crmSyncStatus`, `createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `NewsletterSubscriber` (
    `id` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NULL,
    `email` VARCHAR(191) NOT NULL,
    `status` ENUM('PENDING_CONFIRMATION', 'SUBSCRIBED', 'UNSUBSCRIBED') NOT NULL DEFAULT 'PENDING_CONFIRMATION',
    `consentVersion` VARCHAR(191) NULL,
    `consentedAt` DATETIME(3) NULL,
    `confirmedAt` DATETIME(3) NULL,
    `unsubscribedAt` DATETIME(3) NULL,
    `source` VARCHAR(191) NULL,
    `sourcePage` VARCHAR(191) NULL,
    `locale` VARCHAR(191) NULL,
    `providerKey` VARCHAR(191) NULL,
    `providerSubscriberId` VARCHAR(191) NULL,
    `providerSyncStatus` ENUM('NOT_SYNCED', 'PENDING', 'SYNCED', 'FAILED') NOT NULL DEFAULT 'NOT_SYNCED',
    `providerLastAttemptAt` DATETIME(3) NULL,
    `providerSyncedAt` DATETIME(3) NULL,
    `providerErrorCode` VARCHAR(191) NULL,
    `providerErrorMessage` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `NewsletterSubscriber_email_key`(`email`),
    INDEX `NewsletterSubscriber_userId_createdAt_idx`(`userId`, `createdAt`),
    INDEX `NewsletterSubscriber_status_createdAt_idx`(`status`, `createdAt`),
    INDEX `NewsletterSubscriber_providerKey_providerSubscriberId_idx`(`providerKey`, `providerSubscriberId`),
    INDEX `NewsletterSubscriber_providerSyncStatus_createdAt_idx`(`providerSyncStatus`, `createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `NewsletterConfirmationToken` (
    `id` VARCHAR(191) NOT NULL,
    `subscriberId` VARCHAR(191) NOT NULL,
    `tokenHash` VARCHAR(191) NOT NULL,
    `expiresAt` DATETIME(3) NOT NULL,
    `consumedAt` DATETIME(3) NULL,
    `requestedIpAddress` VARCHAR(191) NULL,
    `requestedUserAgent` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `NewsletterConfirmationToken_tokenHash_key`(`tokenHash`),
    INDEX `NewsletterConfirmationToken_subscriberId_expiresAt_idx`(`subscriberId`, `expiresAt`),
    INDEX `NewsletterConfirmationToken_expiresAt_idx`(`expiresAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `NewsletterConsentEvent` (
    `id` VARCHAR(191) NOT NULL,
    `subscriberId` VARCHAR(191) NOT NULL,
    `type` ENUM('REQUESTED', 'CONFIRMED', 'UNSUBSCRIBED', 'RESUBSCRIBED') NOT NULL,
    `consentVersion` VARCHAR(191) NULL,
    `source` VARCHAR(191) NULL,
    `sourcePage` VARCHAR(191) NULL,
    `locale` VARCHAR(191) NULL,
    `ipAddress` VARCHAR(191) NULL,
    `userAgent` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `NewsletterConsentEvent_subscriberId_createdAt_idx`(`subscriberId`, `createdAt`),
    INDEX `NewsletterConsentEvent_type_createdAt_idx`(`type`, `createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Session` (
    `id` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NOT NULL,
    `tokenHash` VARCHAR(191) NOT NULL,
    `expiresAt` DATETIME(3) NOT NULL,
    `lastAccessedAt` DATETIME(3) NULL,
    `revokedAt` DATETIME(3) NULL,
    `ipAddress` VARCHAR(191) NULL,
    `userAgent` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `Session_tokenHash_key`(`tokenHash`),
    INDEX `Session_userId_expiresAt_idx`(`userId`, `expiresAt`),
    INDEX `Session_expiresAt_idx`(`expiresAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `ContactSubmission` ADD CONSTRAINT `ContactSubmission_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `NewsletterSubscriber` ADD CONSTRAINT `NewsletterSubscriber_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `NewsletterConfirmationToken` ADD CONSTRAINT `NewsletterConfirmationToken_subscriberId_fkey` FOREIGN KEY (`subscriberId`) REFERENCES `NewsletterSubscriber`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `NewsletterConsentEvent` ADD CONSTRAINT `NewsletterConsentEvent_subscriberId_fkey` FOREIGN KEY (`subscriberId`) REFERENCES `NewsletterSubscriber`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Session` ADD CONSTRAINT `Session_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
