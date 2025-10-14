const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { validateModule } = require('../middleware/validation');

const router = express.Router();
const prisma = new PrismaClient();

// GET all modules
router.get('/', async (req, res) => {
  try {
    const modules = await prisma.module.findMany({
      include: {
        famille: {
          include: {
            projet: true
          }
        },
        mccs: {
          include: {
            fils: true
          }
        }
      }
    });
    res.json(modules);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET module by ID
router.get('/:id', async (req, res) => {
  try {
    const module = await prisma.module.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        famille: {
          include: {
            projet: true
          }
        },
        mccs: {
          include: {
            fils: true
          }
        }
      }
    });
    if (!module) return res.status(404).json({ error: 'Module not found' });
    res.json(module);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create module
router.post('/', validateModule, async (req, res) => {
  try {
    const module = await prisma.module.create({
      data: {
        nom: req.body.nom,
        familleId: req.body.familleId
      }
    });
    res.json(module);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update module
router.put('/:id', async (req, res) => {
  try {
    const module = await prisma.module.update({
      where: { id: parseInt(req.params.id) },
      data: {
        nom: req.body.nom,
        familleId: req.body.familleId
      }
    });
    res.json(module);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE module
router.delete('/:id', async (req, res) => {
  try {
    await prisma.module.delete({
      where: { id: parseInt(req.params.id) }
    });
    res.json({ message: 'Module deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;