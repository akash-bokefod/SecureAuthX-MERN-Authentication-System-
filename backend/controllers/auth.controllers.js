import User from '../models/user.js';
import bcrypt, { hash } from 'bcrypt';
import jwt from 'jsonwebtoken';
import { sendResponce } from '../functions/responce.js';
import user from '../models/user.js';
import { sendEmail } from '../functions/sendEmail.js';

export const signup = async (req,res) => {
    try {
        const { username, email, password } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return  sendResponce(res,400,false,"email already registered",null,"EMAIL_ALREADY_REGISTER");
        }

        const hashPass = await bcrypt.hash(password, 10);

        const newUser = new User({
            username,
            email,
            password: hashPass
        });

        await newUser.save();

        sendResponce(res,201,true,"User Created Successfully",{username:newUser.username,email:username.email})

    } catch (err) {
        sendResponce(res,500,false,"server error",null,"INTERNAL SERVER ERROR");
    }
};

export const login = async (req,res) => {
    try {
        const { email, password } = req.body;

        const existingUser = await User.findOne({ email });
        if(!existingUser){
             return  sendResponce(res,400,false,"email not register",null,"email not register");
        }
        const isPassCorrect = await bcrypt.compare(password, existingUser.password);

        if (!isPassCorrect) {
            return  sendResponce(res,400,false,"email or password wrong",null,"email or password wrong");
        }

        const playload={
            id:existingUser.id,
            username:existingUser.username,
        }
        
        const token=jwt.sign(playload,process.env.TOKEN_SECRET,{expiresIn:'1h'});
        sendResponce(res,200,true,"Login Successful",{jwtToken:token,username:existingUser.username,email:existingUser.email});

    } catch (err) {
        console.log(err);
        return  sendResponce(res,500,false,"Server error",null,"INTERNAL SERVER ERROR");
    }
};

export const sendLinkEmail=async (req,res)=>{
    try {
        const {email}=req.body;
        console.log(email);
        const User=await user.findOne({email:email});
        console.log(User);
        if (!User) {
           return sendResponce(res,400,false,"email not register",null,"email not register");           
        }
        const payload={
            email:email
        }
        const token=jwt.sign(payload,process.env.TOKEN_SECRET,{expiresIn:"10m"});
        console.log(token);
        await sendEmail(email,token);
         sendResponce(res,200,true,"send link youe email check your email link valid in 10 min");

    } catch (error) {
        console.log(error);
    }
}

export const resetPassword=async (req,res)=>{
    try {
        const {password}=req.body;
        const {token}=req.params;
        const email=jwt.decode(token).email;
        const User=await user.findOne({email:email});
        if(!User){
            return sendResponce(res,400,false,"Email not register",null,"Email Not Register");
        }

        const hashPass=await bcrypt.hash(password,10);
        User.password=hashPass;
        await User.save();
        
        sendResponce(res,200,true,"Password Reset SuccessFully");
    } catch (error) {
        console.log(error);
        return  sendResponce(res,500,false,"Server error",null,"INTERNAL SERVER ERROR");
    }
}