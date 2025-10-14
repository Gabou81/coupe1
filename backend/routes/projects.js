const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { validateProject } = require('../middleware/validation');

const router = express.Router();
const prisma = new PrismaClient();

// GET all projects
router.get('/', async (req, res) => {
  try {
    const projects = await prisma.project.findMany({
      include: {
        familles: {
          include: {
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
        }
      }
    });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET project by ID
router.get('/:id', async (req, res) => {
  try {
    const project = await prisma.project.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        familles: {
          include: {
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
        }
      }
    });
    if (!project) return res.status(404).json({ error: 'Project not found' });
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create project
router.post('/', validateProject, async (req, res) => {
  try {
    const project = await prisma.project.create({
      data: { nom: req.body.nom }
    });
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update project
router.put('/:id', async (req, res) => {
  try {
    const project = await prisma.project.update({
      where: { id: parseInt(req.params.id) },
      data: { nom: req.body.nom }
    });
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE project
router.delete('/:id', async (req, res) => {
  try {
    await prisma.project.delete({
      where: { id: parseInt(req.params.id) }
    });
    res.json({ message: 'Project deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;