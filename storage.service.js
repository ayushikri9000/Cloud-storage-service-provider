const {ImageKit} = require ("@imagekit/nodejs")  //object destructuring as we have used commonJs module
require("dotenv").config()
const imagekit=new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATEKEY
})

async function uploadFile(buffer){
    const response = await imagekit.files.upload({
        file: buffer.toString("base64"),
        fileName:"image2.jpg"
    })

    return response
}

module.exports=uploadFile