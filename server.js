const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const taskRoutes = require('./routes/taskRoutes');
const cors = require('cors')

const app = express();
app.use(express.json());
app.use('/api/tasks',taskRoutes);
app.use(cors());

//connecting the MongoDB Atlas
const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongooDB Connected!!');
        app.listen(process.env.PORT, () =>{
        console.log(`Server is running on port ${process.env.PORT}`);
        });
        
    } catch (err) {
        console.error('Error in connecting MongoDB:',err);
        process.exit(1);

    }
};

startServer();