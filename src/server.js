require('dotenv').config()
const express = require('express')
const app = express()
const port = process.env.PORT||8080
const hostname = process.env.PORT_NAME

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
 console.log(`Server running at http://${hostname}:${port}`);})
