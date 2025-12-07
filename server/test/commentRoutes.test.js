const request = require("supertest");
const express = require("express");
const mongoose = require("mongoose");
const {MongoMemoryServer} = require("mongodb-memory-server");
const commentRoutes = require("../routes/commentRoutes");
const Profile = require("../models/Profiles");

let app;
let mongoServer;
let profileId;

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);

    const profile = await Profile.create({
        name: "Test Profile",
        mbti: "ENFP",
        enneagram: "7w6",
        zodiac: "Leo",
        image: "https://via.placeholder.com/150"
    });

    profileId = profile._id;

    app = express();
    app.use(express.json());
    app.use("/comments", commentRoutes);
});

afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
    await mongoServer.stop();
});

describe("Comment Routes", () => {
    it("should create a comment", async () => {
        const res = await request(app)
            .post("/comments")
            .send({
                profileId,
                userName: "tester",
                title: "Test Title",
                message: "Test Message",
                enneagram: "9w3",
                zodiac: "Gemini"
            });

        expect(res.statusCode).toBe(201);
        expect(res.body.data.userName).toBe("tester");
    });

    it("should fetch comments by profile", async () => {
        const res = await request(app).get(`/comments/${profileId}`);
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body.data)).toBe(true);
    });

    it("should toggle like status", async () => {
        const createRes = await request(app)
            .post("/comments")
            .send({
                profileId,
                userName: "tester",
                title: "Like testing",
                message: "Like message"
            });

        const commentId = createRes.body.data._id;

        const likeRes = await request(app).patch(`/comments/${commentId}/like`);

        expect(likeRes.statusCode).toBe(200);
        expect(likeRes.body.data.likes).toBe(1);
    });
});