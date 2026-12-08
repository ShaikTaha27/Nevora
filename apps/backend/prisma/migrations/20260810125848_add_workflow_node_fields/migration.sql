/*
  Warnings:

  - Added the required column `data` to the `WorkflowNode` table without a default value. This is not possible if the table is not empty.
  - Added the required column `positionX` to the `WorkflowNode` table without a default value. This is not possible if the table is not empty.
  - Added the required column `positionY` to the `WorkflowNode` table without a default value. This is not possible if the table is not empty.
  - Added the required column `type` to the `WorkflowNode` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "WorkflowNode" ADD COLUMN     "data" JSONB NOT NULL,
ADD COLUMN     "positionX" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "positionY" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "type" TEXT NOT NULL;
