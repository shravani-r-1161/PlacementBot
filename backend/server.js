const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
const users = require("./user");

const app = express();
app.use(cors());
app.use(express.json());

const otpStore = {}; // email -> otp


// ⭐ REGISTER (user sets username)
// ⭐ REGISTER
app.post("/api/register",(req,res)=>{
  const { username, email, password } = req.body;

  if(!username || !email || !password)
    return res.json({success:false,message:"Fill all fields"});

  const existing = users.find(u=>u.email===email);
  if(existing)
    return res.json({success:false,message:"User already exists"});

  users.push({ username, email, password });

  res.json({success:true,message:"Registration successful"});
});


// ⭐ LOGIN
app.post("/api/login",(req,res)=>{
  let { email, password } = req.body;

  email = email.trim();
  password = password.trim();

  const user = users.find(u=>u.email===email);

  if(!user)
    return res.json({success:false,message:"Email not found"});

  if(user.password !== password)
    return res.json({success:false,message:"Invalid password"});

  res.json({success:true,username:user.username});
});


// ⭐ SEND OTP
app.post("/api/send-otp", async (req,res)=>{
  const { email } = req.body;
  const user = users.find(u=>u.email===email);

  if(!user) return res.json({success:false,message:"Email not found"});

  const otp = Math.floor(100000+Math.random()*900000);
  otpStore[email] = otp;

  const transporter = nodemailer.createTransport({
    service:"gmail",
    auth:{
      user:"yourgmail@gmail.com",
      pass:"your_app_password"
    }
  });

  try{
    await transporter.sendMail({
      from:"yourgmail@gmail.com",
      to:email,
      subject:"OTP Reset Password",
      text:`Your OTP is ${otp}`
    });

    res.json({success:true,message:"OTP sent"});
  }catch{
    res.json({success:false,message:"Email send error"});
  }
});


// ⭐ RESET PASSWORD
app.post("/api/reset-password",(req,res)=>{
  const { email, otp, newPassword } = req.body;

  if(String(otpStore[email]) !== String(otp))
    return res.json({success:false,message:"Invalid OTP"});

  const user = users.find(u=>u.email===email);

  if(!user)
    return res.json({success:false,message:"Email not found"});

  user.password = newPassword.trim();

  delete otpStore[email];

  res.json({success:true,message:"Password updated"});
});

app.listen(5000,()=>console.log("Server running on 5000"));