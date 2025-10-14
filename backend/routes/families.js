const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { validateFamily } = require('../middleware/validation');

const router = express.Router();
const prisma = new PrismaClient();

// GET all families
router.get('/', async (req, res) => {
  try {
    const families = await prisma.family.findMany({
      include: {
        projet: true,
        modules: {
          include: {
            mccs: {
              include: {
                fils: true
              }
            }
          }
        }
      }
    });
    res.json(families);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET family by ID
router.get('/:id', async (req, res) => {
  try {
    const family = await prisma.family.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        projet: true,
        modules: {
          include: {
            mccs: {
              include: {
                fils: true
              }
            }
          }
        }
      }
    });
    if (!family) return res.status(404).json({ error: 'Family not found' });
    res.json(family);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create family
router.post('/', validateFamily, async (req, res) => {
  try {
    const family = await prisma.family.create({
      data: {
        nom: req.body.nom,
        projetId: req.body.projetId
      }
    });
    res.json(family);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update family
router.put('/:id', async (req, res) => {
  try {
    const family = await prisma.family.update({
      where: { id: parseInt(req.params.id) },
      data: {
        nom: req.body.nom,
        projetId: req.body.projetId
      }
    });
    res.json(family);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE family
router.delete('/:id', async (req, res) => {
  try {
    await prisma.family.delete({
      where: { id: parseInt(req.params.id) }
    });
    res.json({ message: 'Family deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;