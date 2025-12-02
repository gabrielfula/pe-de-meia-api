/*
  Warnings:

  - Added the required column `categoryId` to the `incomes` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "incomes" ADD COLUMN     "categoryId" INTEGER NOT NULL;
