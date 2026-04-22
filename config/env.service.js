import dotenv from "dotenv";

dotenv.config({ path: "./config/.env" });

const port = process.env.PORT;
const databasePassword = process.env.DATABASEPASSWORD;
const databaseUser = process.env.DATABASEUSER;
const databaseName = process.env.DATABASENAME;

export const env = {
    port,
    databaseName,
    databasePassword,
    databaseUser,
};
