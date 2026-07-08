import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import { MongoMemoryServer } from 'mongodb-memory-server'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000
const MONGO_URI = process.env.MONGO_URI

app.use(cors())
app.use(express.json())

const addressSchema = new mongoose.Schema({
  name: String,
  phone: String,
  address: String,
  city: String,
  pincode: String,
  paymentMethod: String,
  total: Number,
  createdAt: { type: Date, default: Date.now },
})

const Address = mongoose.model('Address', addressSchema)

app.get('/health', (_req, res) => {
  res.json({ ok: true })
})

app.post('/api/addresses', async (req, res) => {
  try {
    const saved = await Address.create(req.body)
    res.status(201).json(saved)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Failed to save address' })
  }
})

app.get('/api/addresses', async (_req, res) => {
  try {
    const addresses = await Address.find().sort({ createdAt: -1 })
    res.json(addresses)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Failed to fetch addresses' })
  }
})

async function startServer() {
  try {
    let uri = MONGO_URI

    if (uri) {
      try {
        await mongoose.connect(uri)
        console.log('MongoDB connected to', uri)
      } catch (error) {
        console.warn('Failed to connect to configured MongoDB, using embedded MongoDB instead.')
        console.warn(error)
        uri = undefined
      }
    }

    if (!uri) {
      const mongoServer = await MongoMemoryServer.create()
      uri = mongoServer.getUri('trend-n-vibe')
      await mongoose.connect(uri)
      console.log('Embedded MongoDB ready at', uri)
    }

    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))
  } catch (error) {
    console.error('MongoDB connection error', error)
    process.exit(1)
  }
}

startServer()
