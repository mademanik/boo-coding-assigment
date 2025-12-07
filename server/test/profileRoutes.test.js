const request = require("supertest");
const express = require("express");
const mongoose = require("mongoose");
const {MongoMemoryServer} = require("mongodb-memory-server");
const profileRoutes = require("../routes/profileRoutes");

let app;
let mongoServer;

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);

    app = express();
    app.use(express.json());
    app.use("/profiles", profileRoutes);
});

afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
    await mongoServer.stop();
});

describe("Profile Routes", () => {

    it("should create a new profile", async () => {
        const res = await request(app)
            .post("/profiles")
            .send({
                name: "Test User",
                mbti: "INTP",
                enneagram: "5w4",
                zodiac: "Gemini",
                image: "https://via.placeholder.com/150"
            });

        expect(res.statusCode).toBe(201);
        expect(res.body.data.name).toBe("Test User");
    });

    it("should return 404 when profile not found", async () => {
        const res = await request(app).get("/profiles/65b10ca96d0f96e43f100333");
        expect(res.statusCode).toBe(404);
    });
});