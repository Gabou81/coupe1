/*
  Warnings:

  - You are about to drop the `Family` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `MCC` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Module` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Project` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Wire` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."Family" DROP CONSTRAINT "Family_projectId_fkey";

-- DropForeignKey
ALTER TABLE "public"."MCC" DROP CONSTRAINT "MCC_moduleId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Module" DROP CONSTRAINT "Module_familyId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Wire" DROP CONSTRAINT "Wire_mccId_fkey";

-- DropTable
DROP TABLE "public"."Family";

-- DropTable
DROP TABLE "public"."MCC";

-- DropTable
DROP TABLE "public"."Module";

-- DropTable
DROP TABLE "public"."Project";

-- DropTable
DROP TABLE "public"."Wire";

-- CreateTable
CREATE TABLE "projets" (
    "id" SERIAL NOT NULL,
    "nom" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "projets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "familles" (
    "id" SERIAL NOT NULL,
    "nom" TEXT NOT NULL,
    "projetId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "familles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "modules" (
    "id" SERIAL NOT NULL,
    "nom" TEXT NOT NULL,
    "familleId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "modules_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "mccs" (
    "id" SERIAL NOT NULL,
    "nom" TEXT NOT NULL,
    "moduleId" INTEGER NOT NULL,
    "cable" TEXT,
    "deg1" INTEGER,
    "deg2" INTEGER,
    "longueur" INTEGER,
    "refgan" TEXT,
    "diametre" TEXT,
    "longganf" INTEGER,
    "reftresse" TEXT,
    "longtresse" INTEGER,
    "capot" TEXT,
    "ecrou" TEXT,
    "allCoupe" TEXT,
    "qte" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "mccs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "fils" (
    "id" SERIAL NOT NULL,
    "mccId" INTEGER NOT NULL,
    "section" TEXT,
    "couleur" TEXT,
    "refContact1" TEXT,
    "refSeal1" TEXT,
    "refContact2" TEXT,
    "refSeal2" TEXT,
    "lcoupe" INTEGER,
    "marquage" TEXT,
    "allSert" TEXT,
    "allMarq" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "fils_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "familles" ADD CONSTRAINT "familles_projetId_fkey" FOREIGN KEY ("projetId") REFERENCES "projets"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "modules" ADD CONSTRAINT "modules_familleId_fkey" FOREIGN KEY ("familleId") REFERENCES "familles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mccs" ADD CONSTRAINT "mccs_moduleId_fkey" FOREIGN KEY ("moduleId") REFERENCES "modules"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fils" ADD CONSTRAINT "fils_mccId_fkey" FOREIGN KEY ("mccId") REFERENCES "mccs"("id") ON DELETE CASCADE ON UPDATE CASCADE;
