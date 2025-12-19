/*
  Warnings:

  - You are about to drop the `menu_items` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "menu_items";

-- CreateTable
CREATE TABLE "menu_list" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "imageUrl" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "menu_list_pkey" PRIMARY KEY ("id")
);
