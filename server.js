import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './config/mongodb.js'
import userRouter from './routes/UserRouter.js'
import imageRouter from './routes/imageRoutes.js'

dotenv.config()

connectDB()
const app =express()

const PORT = process.env.PORT || 4000
 app.use(cors())
 app.use(express.json())

// Sample route
app.get('/', (req,res)=>{
    res.send("hello world")
})
app.use('/api/users',userRouter)
app.use('/api/image',imageRouter)


 app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
 })

 //0MBO6NFZFeAxoWvW