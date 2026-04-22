import { sequelize } from "../connection.js";
import { DataTypes } from "sequelize";
export const usersModel = sequelize.define("users", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true,
        },
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            checkPasswordLength(PW) {
                if (PW.length < 6) {
                    throw new Error(
                        "Password must be at least 6 characters long",
                    );
                }
            },
        },
    },
    role: {
        type: DataTypes.ENUM("admin", "user"),
        allowNull: false,
        defaultValue: "user",
    },
    createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
    },
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
    },
});

usersModel.beforeCreate("checkNameLength", (user) => {
    if (user.name.length <= 2) {
        throw new Error("Name must be at least 3 characters long");
    }
});
