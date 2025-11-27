const express=require('express');
const router=express.Router();
const Question=require('../models/Question');
router.get('/',async(req,res)=>{try{res.json(await Question.find({}));}catch(e){res.status(500).json({message:e.message});}});
router.post('/',async(req,res)=>{try{const q=new Question(req.body);res.status(201).json(await q.save());}catch(e){res.status(400).json({message:e.message});}});
module.exports=router;