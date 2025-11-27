require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
const questionsRoute = require('./routes/questions');
app.use('/api/questions', questionsRoute);
const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI,{useNewUrlParser:true,useUnifiedTopology:true})
.then(()=>{console.log('Connected to MongoDB Atlas');app.listen(PORT,()=>console.log('Server running on',PORT));})
.catch(err=>console.error('DB error',err));