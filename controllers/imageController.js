import axios from 'axios';
import fs from 'fs';

import user  from '../models/UserModel.js'
import FormData from 'form-data';
import { response } from 'express';

const removeImage = async(req,res)=>{

    try{
        const {userId } = req.user
        const User = await user.findById(userId)
        if(!User){
            return res.status(400).json({success:false,message:'user not found'})
        }
        const imagePath = req.file.path
        const imageFile = fs.createReadStream(imagePath)
        const formData = new FormData()
        formData.append('image_file', imageFile)

        const {data }= await axios.post('https://clipdrop-api.co/remove-background/v1',formData,{
            headers:{
                'x-api-key': process.env.CLIPDROP_API,
            },
            responseType:'arraybuffer'
        })
        const base64Image = Buffer.from(data,'binary').toString('base64')
        const resultImage = `data:${req.file.mimetype};base64,${base64Image}`

        res.json({success:true,resultImage,message:"Image background remove successfully"})
    }catch(error){
        console.log(error)
        res.status(500).json({success:false,message:"internal server error"})
    }
}

export {removeImage}

//dc119dc6d52b33dde4f7c3c36059da3e1566fd293d74ef6e11d919999a2a8adb9ae20f0dacd0b37b27632459d894ce8a