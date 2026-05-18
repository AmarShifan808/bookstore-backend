require('dotenv').config()
const express = require('express')
const cors = require('cors')
const router = require('./router')
const bookStoreServer = express()
bookStoreServer.use(cors())
require('./connection')
bookStoreServer.use(express.json())
bookStoreServer.use(router)
bookStoreServer.use("/uploadImages", express.static("./imageUploads"))
const port = 3000

bookStoreServer.listen(port,()=>{
    console.log(`Bookstore server started at port ${port}`)
})

bookStoreServer.get('/', (req, res)=>{
    res.status(200).send("Bookstore server started")
})