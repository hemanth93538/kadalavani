-- DropForeignKey
ALTER TABLE "Employee" DROP CONSTRAINT "Employee_designation_id_fkey";

-- AlterTable
ALTER TABLE "Employee" ALTER COLUMN "designation_id" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Employee" ADD CONSTRAINT "Employee_designation_id_fkey" FOREIGN KEY ("designation_id") REFERENCES "Designation"("id") ON DELETE SET NULL ON UPDATE CASCADE;
