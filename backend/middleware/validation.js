const { body, validationResult } = require('express-validator');

// Validation middleware for project creation
const validateProject = [
  body('name')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Project name must be between 1 and 100 characters'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

// Validation middleware for family creation
const validateFamily = [
  body('name')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Family name must be between 1 and 100 characters'),
  body('projectId')
    .isUUID()
    .withMessage('Valid project ID is required'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

// Validation middleware for module creation
const validateModule = [
  body('name')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Module name must be between 1 and 100 characters'),
  body('familyId')
    .isUUID()
    .withMessage('Valid family ID is required'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

// Validation middleware for MCC creation
const validateMCC = [
  body('name')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('MCC name must be between 1 and 100 characters'),
  body('moduleId')
    .isUUID()
    .withMessage('Valid module ID is required'),
  body('longueur')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Length must be a positive number'),
  body('diametre')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Diameter must be a positive number'),
  body('longganf')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Long ganf must be a positive number'),
  body('longtresse')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Long tresse must be a positive number'),
  body('qte')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Quantity must be a positive integer'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

// Validation middleware for wire creation
const validateWire = [
  body('mccId')
    .isUUID()
    .withMessage('Valid MCC ID is required'),
  body('lCoupe')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('L Coupe must be a positive number'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

module.exports = {
  validateProject,
  validateFamily,
  validateModule,
  validateMCC,
  validateWire
};