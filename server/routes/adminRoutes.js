const express = require("express");
const { adminLogin } = require("../controllers/adminController");
const { getAllComments, getAllBlogs, deleteCommentById, approveCommentById, getDashboard, getAllBlogsAdmin } = require("../controllers/BlogController");

const adminRouter = express.Router();

adminRouter.post("/login", adminLogin);

adminRouter.get("/comments", getAllComments);
adminRouter.get("/blogs", getAllBlogsAdmin);
adminRouter.delete("/delete-comment", deleteCommentById);
adminRouter.post("/approve-comment", approveCommentById);
adminRouter.get("/dashboard", getDashboard);


module.exports = adminRouter;
