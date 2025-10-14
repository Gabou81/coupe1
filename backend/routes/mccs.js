const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { validateMCC } = require('../middleware/validation');

const router = express.Router();
const prisma = new PrismaClient();

// GET all MCCs
router.get('/', async (req, res) => {
  try {
    const mccs = await prisma.mCC.findMany({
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
    res.json(mccs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET MCC by ID
router.get('/:id', async (req, res) => {
  try {
    const mcc = await prisma.mCC.findUnique({
      where: { id: parseInt(req.params.id) },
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
    if (!mcc) return res.status(404).json({ error: 'MCC not found' });
    res.json(mcc);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create MCC
router.post('/', validateMCC, async (req, res) => {
  try {
    const mcc = await prisma.mCC.create({
      data: {
        nom: req.body.nom,
        cable: req.body.cable,
        deg1: req.body.deg1,
        deg2: req.body.deg2,
        longueur: req.body.longueur,
        refgan: req.body.refgan,
        diametre: req.body.diametre,
        longganf: req.body.longganf,
        reftresse: req.body.reftresse,
        longtresse: req.body.longtresse,
        moduleId: req.body.moduleId
      }
    });
    res.json(mcc);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update MCC
router.put('/:id', async (req, res) => {
  try {
    const mcc = await prisma.mCC.update({
      where: { id: parseInt(req.params.id) },
      data: {
        nom: req.body.nom,
        cable: req.body.cable,
        deg1: req.body.deg1,
        deg2: req.body.deg2,
        longueur: req.body.longueur,
        refgan: req.body.refgan,
        diametre: req.body.diametre,
        longganf: req.body.longganf,
        reftresse: req.body.reftresse,
        longtresse: req.body.longtresse
      }
    });
    res.json(mcc);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE MCC
router.delete('/:id', async (req, res) => {
  try {
    await prisma.mCC.delete({
      where: { id: parseInt(req.params.id) }
    });
    res.json({ message: 'MCC deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create wire for MCC
router.post('/:id/wires', async (req, res) => {
  try {
    const wire = await prisma.wire.create({
      data: {
        section: req.body.section,
        couleur: req.body.couleur,
        refContact1: req.body.refContact1,
        refSeal1: req.body.refSeal1,
        refContact2: req.body.refContact2,
        refSeal2: req.body.refSeal2,
        lcoupe: req.body.lcoupe,
        marquage: req.body.marquage,
        ordre: req.body.ordre,
        mccId: parseInt(req.params.id)
      }
    });
    res.json(wire);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;