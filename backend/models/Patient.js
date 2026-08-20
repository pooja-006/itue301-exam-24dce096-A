const mongoose = require('mongoose')

const patientSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    bloodGroup: {
      type: String,
      enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O'],
    },
    age: {
      type: Number,
      min: 0,
    },
  },
  { timestamps: true },
)

module.exports = mongoose.model('Patient', patientSchema)
