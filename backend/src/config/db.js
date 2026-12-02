import mongoose from 'mongoose';

async function connectDB() {

    try {
        const connection = await mongoose.connect(process.env.MONGO_URI);
        console.log(`Connected to Database: ${connection.connection.host}`);
    } catch (err) {
        console.error('Unable to connect database', err);
        throw err; /* use to send error to server.js */
    }

};

export default connectDB;