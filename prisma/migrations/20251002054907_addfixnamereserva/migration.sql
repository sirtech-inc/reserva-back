/*
  Warnings:

  - Added the required column `name` to the `Reserva` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Reserva" ADD COLUMN     "name" TEXT NOT NULL;
