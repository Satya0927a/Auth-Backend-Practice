const app = require("./app");

const port = 3000 || process.env.PORT
app.listen(port,()=>{
  console.log(`the server is live on port ${port}`);
  
})