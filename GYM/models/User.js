import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
 name: String,
  email: String,
  password: String,

  role: {
    type: String,
    default: "user",
  },

  refreshToken: {
    type: String,
    default: null,
  },
});

export default mongoose.model("User", userSchema);
