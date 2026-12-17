const express = require('express');
const postModel = require('./models/post.model');
const multer = require('multer');
const uploadFile = require('./services/storage.service');
const cors = require('cors'); // for cross origin resource sharing

const app = express();
app.use(cors()); // enable cors for all routes // middleware

app.use(express.json()); // this middleware only works if data is in raw format
// but to send file we use form-data => for that we need multer middleware

const upload = multer({storage : multer.memoryStorage()}); // multer middleware

// api to create a post
app.post('/create-post' , upload.single('image'), async (req, res) => {
    //console.log(req.file); // this will give us the file object
    // it will give a buffer
    // buffer is the actual data of the file which we will upload on imagekit

    const result = await uploadFile(req.file.buffer);

    const post = await postModel.create({
        image: result.url,
        caption: req.body.caption
    });
    
    res.status(201).json({
        message: "Post created successfully",
        post: post
    })

    
});

// api to get all posts
app.get('/posts', async (req, res) => {
    const posts = await postModel.find();

    res.status(200).json({
        message: "Posts fetched successfully",
        posts: posts
    })
})



















module.exports = app;