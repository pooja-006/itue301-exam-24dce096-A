require('dotenv').config()

const cors = require('cors')
const express = require('express')
const mongoose = require('mongoose')
const Appointment = require('./models/Appointment')
const Doctor = require('./models/Doctor')
const Patient = require('./models/Patient')

const app = express()
const port = process.env.PORT || 5000

const seedDoctors = [
  { name: 'Dr. Meera Iyer', specialisation: 'Cardiology', email: 'meera.iyer@carepoint.com' },
  { name: 'Dr. Arjun Rao', specialisation: 'Orthopedics', email: 'arjun.rao@carepoint.com' },
  { name: 'Dr. Neha Kapoor', specialisation: 'Dermatology', email: 'neha.kapoor@carepoint.com' },
  { name: 'Dr. Vikram Sen', specialisation: 'General Medicine', email: 'vikram.sen@carepoint.com' },
]

function requestLogger(request, response, next) {
  const timestamp = new Date().toISOString()
  console.log(`[${request.method}] [${request.path}] [${timestamp}]`)
  next()
}

function errorHandler(error, request, response, next) {
  if (response.headersSent) {
    return next(error)
  }

  if (error.name === 'ValidationError') {
    return response.status(400).json({
      message: 'Validation failed',
      errors: Object.values(error.errors).map((item) => ({
        field: item.path,
        message: item.message,
      })),
    })
  }

  if (error.code === 11000) {
    return response.status(409).json({
      message: 'A record with this value already exists',
      field: Object.keys(error.keyPattern)[0],
    })
  }

  if (error.name === 'CastError') {
    return response.status(400).json({
      message: `Invalid value for ${error.path}`,
    })
  }

  console.error(error)
  return response.status(500).json({ message: 'Internal server error' })
}

app.use(requestLogger)
app.use(cors())
app.use(express.json())

app.get('/api/v1/doctors', async (request, response, next) => {
  try {
    const doctors = await Doctor.find().sort({ name: 1 })
    response.status(200).json(doctors)
  } catch (error) {
    next(error)
  }
})

app.post('/api/v1/patients', async (request, response, next) => {
  try {
    const patient = await Patient.create(request.body)
    response.status(201).json(patient)
  } catch (error) {
    next(error)
  }
})

app.get('/api/v1/appointments', async (request, response, next) => {
  try {
    const appointments = await Appointment.find()
      .populate('patientId', 'name email phone')
      .populate('doctorId', 'name specialisation available')
      .sort({ date: 1 })
    response.status(200).json(appointments)
  } catch (error) {
    next(error)
  }
})

app.post('/api/v1/appointments', async (request, response, next) => {
  try {
    const appointment = await Appointment.create(request.body)
    response.status(201).json(appointment)
  } catch (error) {
    next(error)
  }
})

app.use(errorHandler)

async function startServer() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is not configured')
    }

    await mongoose.connect(process.env.MONGO_URI)
    console.log('MongoDB connected successfully')

    if (await Doctor.countDocuments() === 0) {
      await Doctor.insertMany(seedDoctors)
      console.log('Doctor seed data inserted successfully')
    }

    app.listen(port, () => {
      console.log(`Hospital Appointment API running on port ${port}`)
    })
  } catch (error) {
    console.error('Unable to start server:', error.message)
    process.exitCode = 1
  }
}

startServer()

module.exports = app
