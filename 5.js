const express = require("express");   
const app = express();                

app.get("/square/:number", (req, res) => {
  const num = req.params.number;          
  res.send(`Square of ${num} is ${num * num}`); 
});


app.listen(3000, () => {
  console.log("Server running...................");
});
