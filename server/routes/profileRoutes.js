const express = require("express");
const Profile = require("../models/Profiles");
const {successResponse, errorResponse} = require("../utils/response");

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const profile = await Profile.create(req.body);
        return res.status(201).json(
            successResponse(201, profile, "Profile created successfully")
        );

    } catch (error) {
        console.error(error);
        return res.status(500).json(
            errorResponse(500, "Failed to create profile", error.message)
        );
    }
});

router.get("/:id", async (req, res) => {
    try {
        const profile = await Profile.findById(req.params.id);

        if (!profile) {
            return res.status(404).json(errorResponse(404, "Profile not found"));
        }

        return res.render("profile_template", {profile});

    } catch (error) {
        console.error(error);
        return res.status(500).json(errorResponse(500, "Internal server error"));
    }
});

module.exports = router;