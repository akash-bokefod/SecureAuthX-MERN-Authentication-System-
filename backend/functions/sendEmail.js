import nodemailer from 'nodemailer';

export const sendEmail=async (email,token)=>{
    try {
        const link=`http://localhost:5173/resetpassword/${token}`;
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user:process.env.EMAIL,
                pass: process.env.APP_PASS
            }
        });

        const mailOptions = {
            from:`"Auth App", <${process.env.EMAIL}>`,
            to: email,
            subject: "Reset Password",
            html: `<h1>Reset Link</h1> <a href=${link}>${link}<a/> <br/> <P>tab the link and reset your password<p/>`
        };

        const info=await transporter.sendMail(mailOptions);
        console.log(info);
        
    } catch (error) {
        console.log(error)
    }
}


