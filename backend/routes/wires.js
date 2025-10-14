const express = require('express');
const { PrismaClient } = require('@prisma/client');

const router = express.Router();
const prisma = new PrismaClient();

// GET all wires
router.get('/', async (req, res) => {
  try {
    const wires = await prisma.wire.findMany({
      include: {
        mcc: {
          include: {
            module: {
              include: {
                famille: {
                  include: {
                    projet: true
                  }
                }
              }
            }
          }
        }
      }
    });
    res.json(wires);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET wire by ID
router.get('/:id', async (req, res) => {
  try {
    const wire = await prisma.wire.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        mcc: {
          include: {
            module: {
              include: {
                famille: {
                  include: {
                    projet: true
                  }
                }
              }
            }
          }
        }
      }
    });
    if (!wire) return res.status(404).json({ error: 'Wire not found' });
    res.json(wire);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update wire
router.put('/:id', async (req, res) => {
  try {
    const wire = await prisma.wire.update({
      where: { id: parseInt(req.params.id) },
      data: {
        section: req.body.section,
        couleur: req.body.couleur,
        refContact1: req.body.refContact1,
        refSeal1: req.body.refSeal1,
        refContact2: req.body.refContact2,
        refSeal2: req.body.refSeal2,
        lcoupe: req.body.lcoupe,
        marquage: req.body.marquage,
        ordre: req.body.ordre
      }
    });
    res.json(wire);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE wire
router.delete('/:id', async (req, res) => {
  try {
    await prisma.wire.delete({
      where: { id: parseInt(req.params.id) }
    });
    res.json({ message: 'Wire deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;