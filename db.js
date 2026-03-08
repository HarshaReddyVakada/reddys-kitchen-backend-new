const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb://harsha9848210516_db_user:Harsha123@ac-36ognhc-shard-00-00.gnmtjvj.mongodb.net:27017,ac-36ognhc-shard-00-01.gnmtjvj.mongodb.net:27017,ac-36ognhc-shard-00-02.gnmtjvj.mongodb.net:27017/reddysKitchen?ssl=true&replicaSet=atlas-dmw5of-shard-0&authSource=admin&appName=Cluster0"
    );

    console.log("✅ MongoDB Atlas Connected");
  } catch (err) {
    console.error("MongoDB connection error:", err);
  }
};

module.exports = connectDB;