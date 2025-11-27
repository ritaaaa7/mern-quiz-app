// require('dotenv').config();
// const mongoose=require('mongoose');
// const Question=require('./models/Question');
// const data=[{"question":"What is the capital of France?","options":[{"text":"London"},{"text":"Berlin"},{"text":"Paris"},{"text":"Rome"}],"correctIndex":2,"explanation":"Paris is the capital city of France."}];
// mongoose.connect(process.env.MONGO_URI,{useNewUrlParser:true,useUnifiedTopology:true})
// .then(async()=>{await Question.deleteMany({});await Question.insertMany(data);console.log('Seeded');mongoose.disconnect();})
// .catch(err=>console.error(err));

require('dotenv').config();
const mongoose = require('mongoose');
const Question = require('./models/Question');

const data = [
  {
    question: "Which HTML tag is used to create a hyperlink?",
    options: [{ text: "<a>" }, { text: "<link>" }, { text: "<href>" }, { text: "<p>" }],
    correctIndex: 0,
    explanation: "<a> tag (anchor) is used to create hyperlinks in HTML."
  },
  {
    question: "Which CSS property controls text size?",
    options: [{ text: "font-weight" }, { text: "text-size" }, { text: "font-size" }, { text: "text-style" }],
    correctIndex: 2,
    explanation: "font-size property is used to set the size of the text."
  },
  {
    question: "Which JavaScript method is used to convert JSON into an object?",
    options: [{ text: "JSON.convert()" }, { text: "JSON.decode()" }, { text: "JSON.stringify()" }, { text: "JSON.parse()" }],
    correctIndex: 3,
    explanation: "JSON.parse() converts JSON string into JavaScript object."
  },
  {
    question: "Which of the following is used to declare a constant variable in JavaScript?",
    options: [{ text: "var" }, { text: "let" }, { text: "const" }, { text: "static" }],
    correctIndex: 2,
    explanation: "const is used to declare a constant block-scoped variable."
  },
  {
    question: "React is mainly used for:",
    options: [
      { text: "Building user interfaces" },
      { text: "Interacting with databases" },
      { text: "Hosting websites" },
      { text: "Server-side routing" }
    ],
    correctIndex: 0,
    explanation: "React is a JavaScript library for building UI components."
  },
  {
    question: "Which hook is used to manage state in functional components?",
    options: [{ text: "useFetch" }, { text: "useState" }, { text: "useMemo" }, { text: "useReducer" }],
    correctIndex: 1,
    explanation: "useState allows functional components to manage state."
  },
  {
    question: "What is the default HTTP method used when data is sent through a form?",
    options: [{ text: "GET" }, { text: "POST" }, { text: "PUT" }, { text: "PATCH" }],
    correctIndex: 0,
    explanation: "GET is the default HTTP method if not explicitly specified."
  },
  {
    question: "Which database is commonly used in the MERN stack?",
    options: [{ text: "Firebase" }, { text: "MongoDB" }, { text: "MySQL" }, { text: "PostgreSQL" }],
    correctIndex: 1,
    explanation: "MERN stands for MongoDB, Express, React, and Node.js."
  },
  {
    question: "Which command starts a React development server?",
    options: [{ text: "npm build" }, { text: "npm start" }, { text: "npm serve" }, { text: "npm test" }],
    correctIndex: 1,
    explanation: "npm start runs the React development server."
  },
  {
    question: "What does Express.js mainly help with?",
    options: [
      { text: "Styling components" },
      { text: "Managing UI state" },
      { text: "Building backend APIs" },
      { text: "Rendering React pages" }
    ],
    correctIndex: 2,
    explanation: "Express is a Node.js framework used to build backend APIs."
  }
];

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    await Question.deleteMany({});
    await Question.insertMany(data);
    console.log('Seeded Successfully');
    mongoose.disconnect();
  })
  .catch(err => console.error(err));
