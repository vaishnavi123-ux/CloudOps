
require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        if (
            !process.env.JWT_SECRET ||
            process.env.JWT_SECRET.length < 32
        ) {
            throw new Error(
                "A secure JWT_SECRET is required"
            );
        }

        await connectDB();

        app.listen(PORT, () => {
            console.log(
                `CloudOps server running on port ${PORT}`
            );
        });

    } catch (error) {
        console.error(
            "Application startup failed:",
            error.message
        );

        process.exit(1);
    }
};

startServer();
