const express = require('express');
const { PrismaClient } = require('@prisma/client');
const puppeteer = require('puppeteer');

const router = express.Router();
const prisma = new PrismaClient();

// Générer un numéro OF unique
function generateOFNumber() {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 1000);
  return `OF${timestamp}${random}`;
}

// POST print MCC - génère un OF et retourne les données pour impression
router.post('/mcc/:id', async (req, res) => {
  try {
    const mccId = parseInt(req.params.id);

    // Récupérer les données du MCC
    const mcc = await prisma.mCC.findUnique({
      where: { id: mccId },
      include: {
        module: {
          include: {
            famille: {
              include: {
                projet: true
              }
            }
          }
        },
        fils: true
      }
    });

    if (!mcc) {
      return res.status(404).json({ error: 'MCC not found' });
    }

    // Générer un numéro OF unique
    const ofNumber = generateOFNumber();

    // Créer l'enregistrement OF
    const ofRecord = await prisma.oF.create({
      data: {
        numero: ofNumber,
        mccId: mccId,
        ligne: 1,
        posEtiquette: 0,
        etiquette: 0,
        etiquettePosition: '',
        superviseur: 'SUPERVISEUR',
        date: new Date()
      }
    });

    // Préparer les données pour l'impression
    const printData = {
      projet: mcc.module.famille.projet.nom,
      famille: mcc.module.famille.nom,
      module: mcc.module.nom,
      mcc: mcc.nom,
      cable: mcc.cable || '',
      longueur: mcc.longueur || '',
      deg1: mcc.deg1 || '',
      deg2: mcc.deg2 || '',
      refgan: mcc.refgan || '',
      diametre: mcc.diametre || '',
      longganf: mcc.longganf || '',
      capot: mcc.capot || '',
      ecrou: mcc.ecrou || '',
      reftresse: mcc.reftresse || '',
      longtresse: mcc.longtresse || '',
      of: {
        numero: ofRecord.numero,
        ligne: ofRecord.ligne,
        posEtiquette: ofRecord.posEtiquette,
        etiquette: ofRecord.etiquette,
        etiquettePosition: ofRecord.etiquettePosition,
        superviseur: ofRecord.superviseur,
        date: ofRecord.date.toLocaleDateString('fr-FR')
      },
      fils: mcc.fils
        .sort((a, b) => (a.ordre || 0) - (b.ordre || 0))
        .map(fil => ({
          section: fil.section || '',
          couleur: fil.couleur || '',
          refContact1: fil.refContact1 || '',
          refSeal1: fil.refSeal1 || '',
          refContact2: fil.refContact2 || '',
          refSeal2: fil.refSeal2 || '',
          lcoupe: fil.lcoupe || '',
          marquage: fil.marquage || ''
        }))
    };

    res.json(printData);
  } catch (error) {
    console.error('Error generating OF:', error);
    res.status(500).json({ error: error.message });
  }
});

// GET generate PDF for MCC
router.get('/mcc/:id/pdf', async (req, res) => {
  try {
    const mccId = parseInt(req.params.id);

    // Récupérer les données d'impression
    const response = await fetch(`http://localhost:3001/api/print/mcc/${mccId}`, {
      method: 'POST'
    });
    const printData = await response.json();

    // Générer le HTML pour l'impression
    const html = generatePrintHTML(printData);

    // Générer le PDF avec Puppeteer
    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    await page.setContent(html);
    await page.emulateMediaType('print');

    const pdf = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: {
        top: '5mm',
        right: '5mm',
        bottom: '5mm',
        left: '5mm'
      },
      width: '210mm',
      height: '297mm',
      preferCSSPageSize: true
    });

    await browser.close();

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="OF-${printData.of.numero}.pdf"`);
    res.send(pdf);
  } catch (error) {
    console.error('Error generating PDF:', error);
    res.status(500).json({ error: error.message });
  }
});

function generatePrintHTML(data) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>OF ${data.of.numero}</title>
      <style>
        @page {
          size: A4;
          margin: 5mm;
        }
        body {
          font-family: Arial, sans-serif;
          font-size: 12px;
          line-height: 1.4;
          color: #000;
          margin: 0;
          padding: 0;
        }
        .print-content {
          background: white;
          width: 100%;
          margin: 0;
          padding: 10px;
          font-family: Arial, sans-serif;
          font-size: 11px;
          line-height: 1.3;
          color: #000;
          box-sizing: border-box;
        }
        .header {
          text-align: center;
          border: 2px solid #000;
          padding: 10px;
          margin-bottom: 20px;
          background: #f8f9fa;
        }
        .header h1 {
          font-size: 18px;
          font-weight: bold;
          margin: 0;
          text-transform: uppercase;
          letter-spacing: 2px;
          color: #1f2937;
        }
        .of-info {
          border: 1px solid #000;
          padding: 15px;
          margin-bottom: 20px;
          background: #fff;
        }
        .of-info .flex-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
        }
        .of-info .flex-row:last-child {
          margin-bottom: 0;
        }
        .project-details {
          border: 1px solid #000;
          padding: 15px;
          margin-bottom: 20px;
          background: #fff;
        }
        .details-line {
          display: flex;
          flex-wrap: wrap;
          gap: 15px;
          margin-bottom: 8px;
          align-items: center;
        }
        .details-line:last-child {
          margin-bottom: 0;
        }
        .data-box {
          display: inline-block;
          border: 1px solid #000;
          padding: 2px 4px;
          margin-left: 4px;
          min-width: 60px;
          min-height: 16px;
          text-align: center;
          background: #fff;
          font-weight: normal;
          line-height: 1.2;
          vertical-align: middle;
        }
        .small-data-box {
          display: inline-block;
          border: 1px solid #000;
          padding: 2px 4px;
          margin-left: 4px;
          min-width: 20px;
          max-width: 30px;
          min-height: 16px;
          text-align: center;
          background: #fff;
          font-weight: normal;
          line-height: 1.2;
          vertical-align: middle;
        }
        .table-section h3 {
          font-size: 16px;
          font-weight: bold;
          text-align: center;
          margin-bottom: 15px;
          color: #1f2937;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          border: 2px solid #000;
          font-size: 11px;
          background: #fff;
        }
        th {
          border: 1px solid #000;
          padding: 4px 6px;
          font-weight: bold;
          text-align: center;
          font-size: 10px;
          background: #e5e7eb;
        }
        td {
          border: 1px solid #000;
          padding: 3px 6px;
          text-align: center;
          font-size: 9px;
        }
        .ref-code {
          font-family: monospace;
          font-size: 10px;
        }
        .marquage {
          font-weight: bold;
        }
        .footer-info {
          text-align: right;
          margin-top: 15px;
          font-size: 12px;
          font-weight: bold;
          color: #1f2937;
        }
        .etq-position {
          margin-top: 10px;
          padding: 10px;
          border: 1px solid #000;
          background: #f8f9fa;
        }
        .etq-position strong {
          font-weight: bold;
        }
        @media print {
          body {
            margin: 0 !important;
            padding: 0 !important;
          }
          .print-content {
            box-shadow: none !important;
            margin: 0 !important;
            max-width: none !important;
            width: 100% !important;
            padding: 20px !important;
          }
        }
      </style>
    </head>
    <body>
      <div class="print-content">
        <!-- Header -->
        <div class="header">
          <h1>KANBAN ORDER</h1>
        </div>

        <!-- OF Information -->
        <div class="of-info">
          <div class="flex-row">
            <span style="font-weight: bold; font-size: 14px;">O.F N° : ${data.of.numero}</span>
            <span style="font-weight: bold; font-size: 14px;">Lancé par : ${data.of.superviseur}</span>
            <span style="font-weight: bold; font-size: 14px;">${data.of.date}</span>
          </div>
        </div>

        <!-- Project Details -->
        <div class="project-details">
          <div class="details-line">
            <div><strong>Projet:</strong> <span class="data-box">${data.projet}</span></div>
            <div><strong>Famille:</strong> <span class="data-box">${data.famille}</span></div>
            <div><strong>MCC:</strong> <span class="data-box">${data.mcc}</span></div>
            <div><strong>Qté:</strong> <span class="data-box">${data.qte || '1'}</span></div>
            <div><strong>Pos ETIQ:</strong> <span class="data-box">${data.posEtiq || ''}</span></div>
          </div>

          <div class="details-line">
            <div><strong>Cable:</strong> <span class="data-box">${data.cable}</span></div>
            <div><strong>DEG1:</strong> <span class="small-data-box">${data.deg1}</span></div>
            <div><strong>REFGAN:</strong> <span class="data-box">${data.refgan || ''}</span></div>
            <div><strong>DIAMETRE:</strong> <span class="data-box">${data.diametre || ''}</span></div>
            <div><strong>LONGGAN:</strong> <span class="data-box">${data.longganf || ''}</span></div>
          </div>

          <div class="details-line">
            <div><strong>Longueur:</strong> <span class="data-box">${data.longueur} mm</span></div>
            <div><strong>DEG2:</strong> <span class="small-data-box">${data.deg2}</span></div>
            <div><strong>REFTRESSE:</strong> <span class="data-box">${data.reftresse || ''}</span></div>
            <div><strong>LONGTRESSE:</strong> <span class="data-box">${data.longtresse || ''}</span></div>
            <div><strong>CAPOT:</strong> <span class="small-data-box">${data.capot || ''}</span></div>
            <div><strong>ECROU:</strong> <span class="small-data-box">${data.ecrou || ''}</span></div>
          </div>
        </div>

        <!-- Table -->
        <div class="table-section">
          <h3>Tableau de composition MCC</h3>

          <table>
            <thead>
              <tr>
                <th>Section</th>
                <th>Couleur</th>
                <th>RefContact1</th>
                <th>RefSeal1</th>
                <th>RefContact2</th>
                <th>RefSeal2</th>
                <th>Lcoupe</th>
                <th>Marquage</th>
              </tr>
            </thead>
            <tbody>
              ${data.fils.map((fil, index) => `
                <tr style="background: ${index % 2 === 0 ? '#f9fafb' : '#fff'}">
                  <td>${fil.section}</td>
                  <td>${fil.couleur}</td>
                  <td class="ref-code">${fil.refContact1}</td>
                  <td class="ref-code">${fil.refSeal1}</td>
                  <td class="ref-code">${fil.refContact2}</td>
                  <td class="ref-code">${fil.refSeal2}</td>
                  <td>${fil.lcoupe || ''}</td>
                  <td class="marquage">${fil.marquage}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>

          <!-- Footer -->
          <div class="footer-info">
            Nombre de lignes : ${data.fils.length}
          </div>

          <div class="etq-position">
            <strong>ETQ Position:</strong> ${data.of.etiquettePosition || ''}
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
}

module.exports = router;