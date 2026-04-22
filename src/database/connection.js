import { Sequelize } from "sequelize";
import { env } from "../../config/env.service.js";

export const sequelize = new Sequelize(
    env.databaseName,
    env.databaseUser,
    env.databasePassword,
    {
        host: "localhost",
        dialect: "mysql",
    },
);

export const connectToDatabase = async () => {
    try {
        await sequelize.authenticate();
        console.log("Connection has been established successfully.");
    } catch (error) {
        console.error("Unable to connect to the database:", error);
    }
};

export const syncDatabase = async () => {
    try {
        const { userModel } = await import("./model/users.model.js");
        const { postsModel } = await import("./model/posts.model.js");
        const { commentsModel } = await import("./model/comments.model.js");
        await sequelize.sync();
        console.log("Database synchronized successfully.");
    } catch (error) {
        console.error("Unable to synchronize the database:", error);
    }
};
