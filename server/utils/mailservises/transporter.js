import nodemailer from "nodemailer"



async function sendMail(to, subject, text,otp) {
    console.log("for gamil",process.env.GMAIL);
    console.log("for password",process.env.GMAIL_APP_PASSWORD);
    
    const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: {
            user: process.env.GMAIL,
            pass: process.env.GMAIL_APP_PASSWORD
        }
    });

    transporter.verify((error, success) => {
        if (error) {
            console.log("error ", error);

        }
        else {
            console.log("it's ready");

        }
    })
    console.log(process.env.GMAIL_APP_PASSWORD);

    let res = await transporter.sendMail({
        from: process.env.GMAIL,
        to: to,
        subject: subject,
        text: text,
        html:`<p>your verification code is <strong>${otp}</strong></p>`,
    })

    return res



}

export default sendMail;
