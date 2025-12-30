const express = require('express')
const bodyParser = require('body-parser')
const cors = require('cors')
const connectDB = require('./utils/connection')

const userRoute = require('./routes/userRoute')
const medicalRoute = require('./routes/medicalRoute')

const server = express()

server.use(bodyParser.json())
server.use(cors())

server.use('/api', userRoute)
server.use('/medical', medicalRoute)

connectDB()

server.listen(8056, () => {
    console.log('Server started listening on port 8056')
})