const express = require('express');
const dotenv=require('dotenv')
dotenv.config();
const app = express();
const port=process.env.port 
app.use(express.json()) //middlewarew
app.get('/api/test', (req, res) => {
 res.json({"message": "API is working", "app": "Student API"}
 )
});

app.listen(port, () => {
  console.log('Server running on port 3000');
});

