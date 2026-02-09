import express from "express"
import { prisma } from "./db"
const app=express()
app.use(express.json());
app.get("/",(req,res)=>{
    res.json({
        message:"hi there"
    })})

    app.post("/user",async (req,res)=>{
        const username=req.body.username;
        const password=req.body.password;
       try{
         const user=await prisma.user.findMany({where:{
            username
         }})
         if(user.length>0){
            return res.json("user exists ")
         }
        await prisma.user.create({
            data:{
                username,password
            }
        })
        console.log("data inserted");
        res.json({
            message:"data inserted"
        })
       }
       catch(err){
        res.json({
            err
        })
       }
    })

    app.get("/users",async (req,res)=>{
    const users=await prisma.user.findMany();
    res.json({
        users
    })

    })

    app.listen(3000);