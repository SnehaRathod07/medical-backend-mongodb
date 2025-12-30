const mongoose = require('mongoose')

const medicalSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    inStock: { type: Boolean, required: true },
    medicineType: { type: String },          
    dosage: { type: String },              
    manufacturer: { type: String },
    batchNumber: { type: String },
    expiryDate: { type: Date },
    prescriptionRequired: { type: Boolean, default: false },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Users'
    }
})

module.exports = mongoose.model('Medical', medicalSchema)