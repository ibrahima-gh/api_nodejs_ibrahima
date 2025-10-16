const mongoose = require("mongoose");

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("La variable d'environnement MONGODB_URI est requise");
  }

  await mongoose.connect(uri, {
    autoIndex: true
  });
};

module.exports = {
  connectDB
};

