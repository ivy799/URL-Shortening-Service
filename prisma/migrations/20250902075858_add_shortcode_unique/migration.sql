/*
  Warnings:

  - A unique constraint covering the columns `[shortCode]` on the table `Urls` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX `Urls_shortCode_key` ON `Urls`(`shortCode`);
