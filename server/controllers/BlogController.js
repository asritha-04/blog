const fs = require("fs");
const Blog = require("../models/Blog");
const { imagekit } = require("../configs/imageKit");
const Comment = require("../models/Comment");
const generateAIContent = require("../configs/gemini");

const addBlog = async (req, res) => {
  try {
    const { title, subTitle, description, category, isPublished } = JSON.parse(req.body.blog);
    const imageFile = req.file;

    if (!title || !description || !category || !imageFile) {
      return res.json({ success: false, message: "Missing fields" });
    }

    const fileBuffer = fs.readFileSync(imageFile.path);

    const response = await imagekit.upload({
      file: fileBuffer,
      fileName: imageFile.originalname,
      folder: "/blogs",
    });

    const optimizedImageUrl = imagekit.url({
      path: response.filePath,
      transformation: [
        { quality: "auto" },
        { format: "webp" },
        { width: "1280" },
      ],
    });

    await Blog.create({
      title,
      subTitle,
      description,
      category,
      image: optimizedImageUrl,
      isPublished,
    });

    return res.json({ success: true, message: "Blog added successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({ isPublished: true });
    res.json({ success: true, blogs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getBlogById = async (req, res) => {
  try {
    const { blogId } = req.params; // ✅ FIXED
    const blog = await Blog.findById(blogId);
    if (!blog) {
      return res.json({ success: false, message: "Blog not found" });
    }

    return res.json({ success: true, blog });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const deleteBlogById = async (req, res) => {
  const { id } = req.body;
  await Blog.findByIdAndDelete(id);
  return res.json({ success: true, message: "Blog deleted successfully" });
};

const togglePublish = async (req, res) => {
  try {
    const blog = await Blog.findById(req.body.id);
    if (!blog) return res.json({ success: false, message: "Blog not found" });

    blog.isPublished = !blog.isPublished;
    await blog.save();

    res.json({ success: true, message: `Blog ${blog.isPublished ? 'published' : 'unpublished'}` });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};



const addComment= async(req,res)=>{
    try{
        const{blog,name,content} =req.body;
        await Comment.create({blog,name,content});

        res.json({success:true,message:"comment added successfully"});
    }
    catch(error)
    {
        res.json({success:false,message:error.message});
    }

}



const getAllBlogsAdmin = async (req, res) => {
  try {
    const blogs = await Blog.find({}).sort({ createdAt: -1 });
    res.json({ success: true, blogs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};



const getBlogComments = async (req, res) => {
  try {
    const {blogId}=req.body;
    const comments=await Comment.find({blog:blogId,isApproved:true}).sort({createdAt:-1})
    res.json({ success: true, comments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getAllComments=async(req,res)=>{
    try{
        const comments=await Comment.find({}).populate("blog").sort({createdAt:-1});
        res.json({ success: true, comments });
    }
    catch(error)
    {
        res.status(500).json({ success: false, message: error.message });
    }
}



const getDashboard=async(req,res)=>{
    try{
        const recentBlogs=await Blog.find({}).sort({createdAt:-1});
        const blogs=await Blog.countDocuments();
        const comments=await Comment.countDocuments();
        const drafts=await Blog.countDocuments({isPublished:false});

        const dashboardData={
            blogs,comments,drafts,recentBlogs
        }
        res.json({ success: true, dashboardData });
    }
    catch(error)
    {
        res.status(500).json({ success: false, message: error.message });
    }
}



const deleteCommentById = async (req, res) => {
  try {
    const { id } = req.body;
    await Comment.findByIdAndDelete(id);

    return res.json({ success: true, message: "Comment deleted successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};


const approveCommentById = async (req, res) => {
  try {
    const { id } = req.body;
    await Comment.findByIdAndUpdate(id,{isApproved:true});

    return res.json({ success: true, message: "Comment approved successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};



const generateContent = async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ success: false, message: "Prompt is required" });
    }

    const content = await generateAIContent(
      prompt + " — generate a blog content for this topic in simple text form"
    );

    res.json({ success: true, content });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


module.exports = {
  addBlog,
  getAllBlogs,
  getBlogById,
  deleteBlogById,
  togglePublish,
  addComment,
  getBlogComments,
  getAllComments,
  getAllBlogsAdmin,
  deleteCommentById,
  getDashboard,
  approveCommentById,
  generateContent
};
