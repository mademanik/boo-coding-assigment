'use strict';

const express = require('express');
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");
const profileRoutes = require("./routes/profileRoutes");
const commentRoutes = require("./routes/commentRoutes");

const app = express();
const port =  process.env.PORT || 3000;
app.use(express.json());
app.use(express.static("public"));

async function startServer() {
    const mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);
    console.log("MongoDb Memory started on " + uri);
}

startServer();

// set the view engine to ejs
app.set('view engine', 'ejs');

// routes
// app.use('/', require('./routes/profile')());
app.use("/profiles", profileRoutes);
app.use("/comments", commentRoutes);

// start server
const server = app.listen(port);
console.log('Express started. Listening on %s', port);