const express = require('express');
const Comment = require("../models/Comments");
const {successResponse, errorResponse} = require("../utils/response");

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const {profileId, userName, title, message} = req.body;
        if (!profileId || !userName || !title || !message) {
            return res.status(400).json(errorResponse(400, "Missing required fields"));
        }

        const comment = await Comment.create(req.body);
        return res.status(201).json(successResponse(201, comment, "Comment created"));
    } catch (error) {
        return res.status(500).json(errorResponse(500, "Failed to create comment"));
    }
});

router.get("/:profileId", async (req, res) => {
    try {
        const {profileId} = req.params;
        const {sort, filter} = req.query;

        let query = Comment.find({profileId});

        if (filter) query = query.where("mbti").equals(filter);

        if (sort === "recent") query = query.sort({createdAt: -1});
        if (sort === "best") query = query.sort({likes: -1});

        const comments = await query.exec();

        return res.status(200).json(
            successResponse(200, comments, "Comments fetched successfully")
        );

    } catch (error) {
        console.error(error);
        return res.status(500).json(
            errorResponse(500, "Failed to fetch comments")
        );
    }
});

router.patch("/:id/like", async (req, res) => {
    try {
        const {id} = req.params;

        const comment = await Comment.findById(id);
        if (!comment) {
            return res.status(404).json(
                errorResponse(404, "Comment not found")
            );
        }

        comment.likes = comment.likes > 0 ? comment.likes - 1 : comment.likes + 1;
        await comment.save();

        return res.status(200).json(
            successResponse(200, comment, "Like status updated")
        );

    } catch (error) {
        console.error(error);
        return res.status(500).json(
            errorResponse(500, "Failed to update like status")
        );
    }
});

module.exports = router;