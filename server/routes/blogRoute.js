const express = require("express");
const multer = require("multer");
const { addBlog, getAllBlogs, getBlogById, deleteBlogById, togglePublish, addComment, getBlogComments, getAllBlogsAdmin, generateContent } = require("../controllers/BlogController"); // ✅ destructured

const upload = multer({ dest: "uploads/" });
const blogRouter = express.Router();

blogRouter.post("/add", upload.single("image"), addBlog);
blogRouter.get("/all", getAllBlogs);
blogRouter.get("/:blogId", getBlogById);
blogRouter.post('/delete', deleteBlogById);
blogRouter.post('/toggle-publish', togglePublish);
blogRouter.post("/add-comment", addComment);
blogRouter.post("/comments", getBlogComments);

blogRouter.post("/generate", generateContent);


module.exports = blogRouter;
