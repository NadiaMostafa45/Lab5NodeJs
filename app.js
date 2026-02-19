require("dotenv").config();
const express = require("express");
const connectDB = require("./Databases/dbConnection");

const authRoutes = require("./Modules/Auth/auth.route");
const postRoutes = require("./Modules/Posts/post.route");
const commentRoutes = require("./Modules/Comments/comment.route");

const errorHandler = require("./Middleware/error.middleware");

const app = express();

connectDB();

app.use(express.json());

app.use("/auth", authRoutes);
app.use("/posts", postRoutes);
app.use("/comments", commentRoutes);

app.use(errorHandler);

app.listen(process.env.PORT, () => {
  console.log("Server running on port", process.env.PORT);
});
