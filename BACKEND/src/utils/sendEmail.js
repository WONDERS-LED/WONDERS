const nodemailer = require("nodemailer")

const sendEmail = async ({to,subject,message})=>{

    try {

        const transpoter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 587,
            secure: false,
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        })

        await transpoter.sendMail({
            from:`"WONDERS" <${process.env.EMAIL_USER}>`,
            to,
            subject,
            text:message,
            html: `
                <div style="font-family: Arial, sans-serif; line-height: 1.6">
                    <h2>WONDERS - Password Reset</h2>
                    <p>Your One-Time Password (OTP) is:</p>
                    <h1 style="letter-spacing: 4px;">${message.match(/\d+/)?.[0]}</h1>
                    <p>This OTP is valid for <b>10 minutes</b>.</p>
                    <p>If you did not request this, please ignore this email.</p>
                </div>
            `
        })
        
    } catch (error) {
        console.log("Error at Send Mail :- ",error)
        throw error
    }

}

module.exports = sendEmail