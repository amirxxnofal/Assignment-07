import { error } from "node:console";
import { usersModel } from "../../database/model/users.model.js";
import postsModel from "../../database/model/posts.model.js";
import commentsModel from "../../database/model/comments.model.js";
import { sequelize } from "../../database/connection.js";

export const createNewPost = async (req, res) => {
    const { title, content, userId } = req.body;
    try {
        if (!title || !content || !userId)
            return res.status(400).json({ error: "Enter valid input" });
        const userExist = await usersModel.findByPk(userId);
        if (!userExist)
            return res.status(404).json({ error: "User not found" });
        const post = await new postsModel({ title, content, userId });
        await post.save();
        res.status(201).json({ message: "Post created successfully." });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const deletePost = async (req, res) => {
    const { postId } = req.params;
    const { userId } = req.body;
    try {
        if (!userId || !postId)
            return res.status(400).json({ error: "Enter valid IDs" });
        const post = await postsModel.findByPk(postId);
        if (!post) return res.status(404).json({ error: "Post not found" });
        if (post.userId !== userId)
            return res
                .status(404)
                .json({ error: "You are not authorized to delete this post." });
        await post.destroy();
        res.status(200).json({ message: "Post deleted successfully." });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getAllPostswithUserAndComments = async (req, res) => {
    try {
        const posts = await postsModel.findAll({
            attributes: ["id", "title"],
            include: [
                {
                    model: usersModel,
                    attributes: ["id", "name"],
                },
                {
                    model: commentsModel,
                    attributes: ["id", "content"],
                },
            ],
        });

        res.status(200).json({ posts });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getAllPostsAndCountComment = async (req, res) => {
    try {
        const posts = await postsModel.findAll({
            attributes: [
                "id",
                "title",
                [
                    sequelize.fn("COUNT", sequelize.col("comments.id")),
                    "commentCount",
                ],
            ],
            include: [{ model: commentsModel, attributes: [] }],
            group: ["postsModel.id"],
        });

        res.status(200).json({ posts });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};





