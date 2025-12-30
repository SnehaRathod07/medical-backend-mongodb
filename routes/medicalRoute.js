const express = require('express')
const router = express.Router()
const medicalController = require('../controllers/medicalController')
const { authenticate, authorize } = require('../controllers/middleware')

router.post(
    '/add-medical',
    authenticate,
    authorize('user'),
    medicalController.addMedical
)

router.get(
    '/get-medical',
    authenticate,
    authorize('user'),
    medicalController.getMedical
)

router.put(
    '/update-medical/:id',
    authenticate,
    authorize('user'),
    medicalController.updateMedical
)

router.delete(
    '/delete-medical/:id',
    authenticate,
    authorize('user'),
    medicalController.deleteMedical
)

module.exports = router