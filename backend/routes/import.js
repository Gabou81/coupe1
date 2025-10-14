const express = require('express');
const ExcelJS = require('exceljs');
const { PrismaClient } = require('@prisma/client');
const multer = require('multer');

const router = express.Router();
const prisma = new PrismaClient();

// Configure multer for file upload
const upload = multer({ dest: 'uploads/' });

// POST import Excel file
router.post('/excel', upload.single('file'), async (req, res) => {
  try {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(req.file.path);

    const worksheet = workbook.worksheets[0];
    const rows = [];

    worksheet.eachRow((row, rowNumber) => {
      if (rowNumber >= 7) { // Start from row 7
        const rowData = {
          // Colonnes selon les données fournies
          projet: row.getCell(1).value?.toString().trim() || '', // Colonne A: Projet
          famille: row.getCell(5).value?.toString().trim() || '', // Colonne E: Famille
          module: row.getCell(3).value?.toString().trim() || '', // Colonne C: Module
          mcc: row.getCell(4).value?.toString().trim() || '', // Colonne D: MCC

          // Données générales du MCC
          cable: row.getCell(12).value?.toString().trim() || '', // Colonne L: CableNum
          deg1: row.getCell(29).value?.toString().trim() || '', // Colonne AC: Deg1
          deg2: row.getCell(39).value?.toString().trim() || '', // Colonne AM: Deg2
          longueur: row.getCell(18).value?.toString().trim() || '', // Colonne R: Longueur
          refgan: row.getCell(42).value?.toString().trim() || '', // Colonne AP: RefGan
          diametre: row.getCell(43).value?.toString().trim() || '', // Colonne AQ: Diametre
          longganf: row.getCell(44).value?.toString().trim() || '', // Colonne AR: LongGanf
          reftresse: row.getCell(48).value?.toString().trim() || '', // Colonne AV: Reftresse
          longtresse: row.getCell(49).value?.toString().trim() || '', // Colonne AW: Longtresse

          // Composition MCC (fils)
          section: row.getCell(15).value?.toString().trim() || '', // Colonne O: Section
          couleur: row.getCell(16).value?.toString().trim() || '', // Colonne P: Couleur
          refContact1: row.getCell(21).value?.toString().trim() || '', // Colonne U: RefContact1
          refSeal1: row.getCell(24).value?.toString().trim() || '', // Colonne X: RefSeal1
          refContact2: row.getCell(31).value?.toString().trim() || '', // Colonne AE: RefContact2
          refSeal2: row.getCell(34).value?.toString().trim() || '', // Colonne AH: RefSeal2
          lCoupe: row.getCell(35).value?.toString().trim() || '', // Colonne AI: Lcoupe
          marquage: row.getCell(10).value?.toString().trim() || '', // Colonne J: Marquage
          ordre: rowNumber // Numéro de ligne Excel
        };

        // Set defaults if missing
        if (!rowData.projet.trim()) rowData.projet = 'Default Project';
        if (!rowData.famille.trim()) rowData.famille = rowData.mcc.split('-')[0] || 'Default Family';
        if (!rowData.module.trim()) rowData.module = rowData.mcc.split('-')[0] || 'Default Module';

        // Only add rows with MCC
        if (rowData.mcc && rowData.mcc.trim()) {
          rows.push(rowData);
        }
      }
    });

    // Process and save data
    const result = await processImportData(rows);
    res.json({ message: 'Import successful', result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

async function processImportData(rows) {
  const projects = {};
  const families = {};
  const modules = {};
  const mccs = {};
  const processedMCCs = new Set();

  console.log(`Processing ${rows.length} rows from Excel file...`);

  for (const row of rows) {
    try {
      // Skip rows without MCC
      if (!row.mcc || !row.mcc.trim()) {
        console.log('Skipping row with missing MCC:', row);
        continue;
      }

      // Create or get project
      if (!projects[row.projet]) {
        projects[row.projet] = await prisma.project.upsert({
          where: { nom: row.projet },
          update: {},
          create: { nom: row.projet }
        });
        console.log(`Created/found project: ${row.projet}`);
      }

      // Create or get family
      const familyKey = `${row.projet}-${row.famille}`;
      if (!families[familyKey]) {
        families[familyKey] = await prisma.family.upsert({
          where: {
            nom_projetId: {
              nom: row.famille,
              projetId: projects[row.projet].id
            }
          },
          update: {},
          create: {
            nom: row.famille,
            projetId: projects[row.projet].id
          }
        });
        console.log(`Created/found family: ${row.famille} in project: ${row.projet}`);
      }

      // Create or get module
      const moduleKey = `${familyKey}-${row.module}`;
      if (!modules[moduleKey]) {
        modules[moduleKey] = await prisma.module.upsert({
          where: {
            nom_familleId: {
              nom: row.module,
              familleId: families[familyKey].id
            }
          },
          update: {},
          create: {
            nom: row.module,
            familleId: families[familyKey].id
          }
        });
        console.log(`Created/found module: ${row.module} in family: ${row.famille}`);
      }

      // Group rows by MCC - only create MCC once per unique MCC name
      const mccKey = `${moduleKey}-${row.mcc}`;
      if (!processedMCCs.has(mccKey)) {
        // Find all rows for this MCC to get general data and composition
        const mccRows = rows.filter(r => r.projet === row.projet && r.famille === row.famille && r.module === row.module && r.mcc === row.mcc);
        const firstRow = mccRows[0];

        // Create MCC with general data
        const mcc = await prisma.mCC.upsert({
          where: {
            nom_moduleId: {
              nom: firstRow.mcc,
              moduleId: modules[moduleKey].id
            }
          },
          update: {},
          create: {
            nom: firstRow.mcc,
            cable: firstRow.cable || null,
            deg1: firstRow.deg1 ? parseFloat(firstRow.deg1) : null,
            deg2: firstRow.deg2 ? parseFloat(firstRow.deg2) : null,
            longueur: firstRow.longueur ? parseFloat(firstRow.longueur) : null,
            refgan: firstRow.refgan || null,
            diametre: firstRow.diametre || null,
            longganf: firstRow.longganf ? parseFloat(firstRow.longganf) : null,
            reftresse: firstRow.reftresse || null,
            longtresse: firstRow.longtresse ? parseFloat(firstRow.longtresse) : null,
            moduleId: modules[moduleKey].id
          }
        });

        mccs[mccKey] = mcc;
        processedMCCs.add(mccKey);
        console.log(`Created MCC: ${firstRow.mcc} with ${mccRows.length} composition rows`);

        // Create wire entries for each row of this MCC (only if they don't already exist)
        for (const mccRow of mccRows) {
          // Check if wire already exists for this MCC with same order
          const existingWire = await prisma.wire.findFirst({
            where: {
              mccId: mcc.id,
              ordre: mccRow.ordre
            }
          });

          if (!existingWire) {
            await prisma.wire.create({
              data: {
                section: mccRow.section || null,
                couleur: mccRow.couleur || null,
                refContact1: mccRow.refContact1 || null,
                refSeal1: mccRow.refSeal1 || null,
                refContact2: mccRow.refContact2 || null,
                refSeal2: mccRow.refSeal2 || null,
                lcoupe: mccRow.lCoupe ? parseFloat(mccRow.lCoupe) : null,
                marquage: mccRow.marquage || null,
                ordre: mccRow.ordre,
                mccId: mcc.id
              }
            });
            console.log(`Created wire with order ${mccRow.ordre} for MCC ${firstRow.mcc}`);
          } else {
            console.log(`Wire with order ${mccRow.ordre} already exists for MCC ${firstRow.mcc}, skipping`);
          }
        }
      }

    } catch (error) {
      console.error('Error processing row:', row, error);
      // Continue with next row instead of stopping the entire import
    }
  }

  console.log('Import completed successfully');
  return {
    projects: Object.keys(projects).length,
    families: Object.keys(families).length,
    modules: Object.keys(modules).length,
    mccs: processedMCCs.size,
    totalRows: rows.length
  };
}

module.exports = router;