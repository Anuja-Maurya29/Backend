import express from 'express'
import { readUser } from '../controllers/readUser.js'
const readRouter = express.Router()

    readRouter.get('/read',readUser)

    export default readRouter