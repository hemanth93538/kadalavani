/*
  Warnings:

  - Added the required column `status` to the `Category` table without a default value. This is not possible if the table is not empty.
  - Added the required column `status` to the `Tag` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Category" ADD COLUMN     "descriptions" TEXT,
ADD COLUMN     "status" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "Tag" ADD COLUMN     "descriptions" TEXT,
ADD COLUMN     "status" INTEGER NOT NULL;
