require("dotenv").config();
const app = require("./src/app");
const { connectDB } = require("./src/config/database");

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      // eslint-disable-next-line no-console
      console.log(`Serveur démarré sur http://localhost:${PORT}`);
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Impossible de démarrer le serveur :", error);
    process.exit(1);
  }
};

startServer();

