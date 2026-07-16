import mongoose from "mongoose";


const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to local MongoDB'))
  .catch(err => console.error('Connection error:', err));;
  //console.log("MongoDB Connected");
};

export default connectDB;
