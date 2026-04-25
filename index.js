const express = require('express');
const app = express();

app.use(express.json());

const users=[
    {id:1, name:"doha"},
    {id:2, name:"ali"}
]

app.get("/api/users", (req, res) => {
  res.status(200).json(users)
});


app.get("/api/users/:id", (req, res) => {

  const id=+req.params.id
  const user= users.find(e=>e.id===id) 
  if(!user){
    return res.status(400).json("not found")
  } 
  return res.status(200).json(user)
});


app.post("/api/users", (req, res) => {
  const{name}=req.body;

  users.push({
    id:new Date().getTime(),
    name
  })
  res.status(201).json({message:"added"})
});

app.listen(3000, () => {
  console.log('hello world ');
});

// http://localhost:3000/api/users/2