import express from 'express'
import { createUser } from '../controllers/createUser.js'

const createRouter = express.Router()

createRouter.post('/create', createUser)

export default createRouter