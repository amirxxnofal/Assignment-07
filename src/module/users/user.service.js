import { Op } from "sequelize";
import { usersModel } from "../../database/model/users.model.js";

export const createNewUser = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        if (!name || !email || !password)
            return res.status(400).json({ error: "Enter valid input!" });

        const checkEmail = await usersModel.findOne({ where: { email } });
        if (checkEmail)
            return res.status(400).json({ message: "Email already exists." });

        const user = await usersModel.build({ name, email, password });
        await user.save();
        res.status(201).json({ message: "User added successfully." });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const updateUser = async (req, res) => {
    const { id } = req.params;
    const { name, email, role, password } = req.body;
    try {
        let user = {};
        if (name) user.name = name;
        if (email) {
            const checkEmail = await usersModel.findOne({
                where: {
                    email,
                    id: { [Op.ne]: id },
                },
            });
            if (checkEmail)
                return res
                    .status(400)
                    .json({ message: "Email already exists." });
            user.email = email;
        }
        if (role) user.role = role;
        if (password) user.password = password;
        await usersModel.upsert({ id, ...user }, { validate: false });
        res.status(200).json({
            message: "User created or updated successfully.",
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const findUserByEmail = async (req, res) => {
    const { email } = req.query;
    try {
        if (!email)
            return res.status(400).json({ error: "Enter valid email!" });
        const user = await usersModel.findOne({
            where: { email },
            attributes: { exclude: ["password"] },
        });
        if (!user) return res.status(400).json({ error: "No user found" });
        res.status(200).json({ success: true, user });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const findUserByPK = async (req, res) => {
    const { id } = req.params;
    try {
        if (!id) return res.status(400).json({ error: "Enter valid id!" });
        const user = await usersModel.findByPk(id, {
            attributes: { exclude: ["role", "password"] },
        });
        if (!user) return res.status(400).json({ error: "No user found" });
        res.status(200).json({ success: true, user });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
