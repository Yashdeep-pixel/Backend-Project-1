const ImageKit = require("@imagekit/nodejs");
const dotenv = require('dotenv');
dotenv.config();


const imagekit = new ImageKit({
    privateKey : process.env.IMAGE_KIT_PRIVATE_KEY,
})

async function uploadFile(buffer) {
    const result = await imagekit.files.upload({
        file: buffer.toString('base64'), // convert buffer to base64 string . in imagekit it needs to be done
        fileName: "image.jpg"
    });
    return result;
}

module.exports = uploadFile;

