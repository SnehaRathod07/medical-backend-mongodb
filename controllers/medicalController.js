const Medical = require('../models/medical')

exports.addMedical = async (req, res) => {
    try {
        const {
            name,
            price,
            category,
            inStock,
            medicineType,
            dosage,
            manufacturer,
            batchNumber,
            expiryDate,
            prescriptionRequired
        } = req.body

        await Medical.create({
            name,
            price,
            category,
            inStock,
            medicineType,
            dosage,
            manufacturer,
            batchNumber,
            expiryDate,
            prescriptionRequired,
            createdBy: req.user.id
        })

        res.json({ status: true, message: 'Medical item added successfully !!' })
    } catch (error) {
        console.log('Error:', error)
        res.json({ status: false, message: 'Internal server error' })
    }
}

exports.getMedical = async (req, res) => {
    try {
        const medicals = await Medical.find({ createdBy: req.user.id })
        res.json({ status: true, message: medicals })
    } catch (error) {
        console.log('Error:', error)
        res.json({ status: false, message: 'Internal server error' })
    }
}

exports.updateMedical = async (req, res) => {
    try {
        const id = req.params.id
        await Medical.findByIdAndUpdate(id, req.body, { new: true })

        res.json({ status: true, message: 'Medical item updated successfully !!' })
    } catch (error) {
        console.log('Error:', error)
        res.json({ status: false, message: 'Internal server error !!' })
    }
}

exports.deleteMedical = async (req, res) => {
    try {
        const id = req.params.id
        await Medical.findByIdAndDelete(id)

        res.json({ status: true, message: 'Medical item deleted successfully !!' })
    } catch (error) {
        console.log('Error:', error)
        res.json({ status: false, message: 'Internal server error' })
    }
}