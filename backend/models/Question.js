const mongoose=require('mongoose');
const OptionSchema=new mongoose.Schema({text:{type:String,required:true}});
const QuestionSchema=new mongoose.Schema({
 question:{type:String,required:true},
 options:[{text:String}],
 correctIndex:{type:Number,required:true},
 explanation:{type:String}
});
module.exports=mongoose.model('Question',QuestionSchema);