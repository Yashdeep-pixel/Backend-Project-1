// we will use cloud storage provider
// we will use it to store files( like images ) as database is not designed to store files
// files => cloud storage provider => url
// we will store this url in the database
// we will use imagekit( cloud storage provider )


const app = require('./src/app');
const connectdb = require('./src/db/db');

connectdb();

app.listen(3000,() => {
    console.log('Server is running on port 3000');
})

// cors => cross origin resource sharing
// by default web browsers block requests from different origins for security reasons( i.e. from frontend to backend and vice versa )
