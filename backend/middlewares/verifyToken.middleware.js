import jwt from 'jsonwebtoken';
import { sendResponce } from '../functions/responce.js';
export const verifyToken=(req,res,next)=>{
    try {
        const token=req.params.token || req.headers.authorization?.split(' ')[1] ;
        console.log(token);
        const decode=jwt.verify(token,process.env.TOKEN_SECRET);
        console.log(decode);
        next()
    } catch (error) {
        console.log(error);
        return sendResponce(res,401,false,"invalide Token or Reset link expaiery",null,"invalide Token or Reset link expaiery");
    }
}