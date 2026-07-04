require("dotenv").config();

const mongoose = require("mongoose");
const http = require("http");

const app = require("./app");

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("✅ MongoDB Connected");

        server.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("❌ Database Connection Error");
        console.error(error.message);
    }
}

connectDB();