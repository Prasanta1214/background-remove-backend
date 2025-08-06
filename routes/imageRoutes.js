import express from "express";
import upload from '../middleware/multer.js'
import auth from '../middleware/auth.js'
import { removeImage } from "../controllers/imageController.js";

const imageRouter = express.Router();

imageRouter.post('/remove-bg',upload.single('image'),auth,removeImage)

export default imageRouter;
