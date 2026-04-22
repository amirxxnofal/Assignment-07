import { Op } from "sequelize";
import commentsModel from "../../database/model/comments.model.js";
import { usersModel } from "../../database/model/users.model.js";
import postsModel from "../../database/model/posts.model.js";

export const createMultiComments = async (req, res) => {
    const { comments } = req.body;
    try {
        if (!comments || comments.length === 0)
            return res
                .status(400)
                .json({ error: "Enter at least one comment" });

        const createdComments = await commentsModel.bulkCreate(comments);
        res.status(201).json({ success: true, message: "Comments created" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const updateContentById = async (req, res) => {
    const { commentId } = req.params;
    const { userId, content } = req.body;

    try {
        const comment = await commentsModel.findByPk(commentId);
        if (!comment)
            return res.status(404).json({ error: "Comment not found" });
        if (comment.userId !== userId)
            return res.status(401).json({
                error: "You are not authorized to update this comment.",
            });
        if (!content)
            return res.status(400).json({ error: "Content must not be null" });
        comment.content = content;
        await comment.save();
        return res
            .status(200)
            .json({ success: true, message: "Comment Updated", comment });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const findOrCreateComment = async (req, res) => {
    const { postId, userId, content } = req.body;
    try {
        if (!postId || !userId || !content)
            return res.status(400).json({ error: "Enter valid input!" });
        const [comment, created] = await commentsModel.findOrCreate({
            where: {
                userId,
                postId,
                content,
            },
        });
        res.status(200).json({ comment, created });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getCommentsWithSpecificWord = async (req, res) => {
    const { word } = req.query;
    try {
        const comment = await commentsModel.findAndCountAll({
            where: { content: { [Op.like]: `%${word}%` } },
        });
        if (comment.count === 0)
            return res.status(200).json({ message: "No comment found!" });
        res.status(200).json({ count: comment.count, comment: comment.rows });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const get3MostRecentComments = async (req, res) => {
    const { postId } = req.params;
    try {
        const comments = await commentsModel.findAll({
            where: { postId },
            order: [["createdAt", "DESC"]],
            limit: 3,
            attributes: ["id", "content", "createdAt"],
        });
        if (comments.length === 0)
            return res.status(200).json({ message: "No comment found" });

        res.status(200).json({ comments });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getCommentByPK = async (req, res) => {
    const { id } = req.params;
    try {
        const comment = await commentsModel.findByPk(id, {
            attributes: ["id", "content"],
            include: [
                {
                    model: usersModel,
                    attributes: ["id", "name", "email"],
                },
                {
                    model: postsModel,
                    attributes: ["id", "title", "content"],
                },
            ],
        });
        if (!comment)
            return res.status(200).json({ message: "No comment found" });

        res.status(200).json({ comment });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
