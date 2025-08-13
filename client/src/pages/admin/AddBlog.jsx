import React, { useState, useRef } from 'react';
import { blogCategories } from '../../assets/assets';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useAppContext } from '../../context/AppContext';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import parse from 'html-react-parser';

const AddBlog = () => {
  const { fetchBlogs } = useAppContext();

  const [formData, setFormData] = useState({
    title: '',
    subTitle: '',
    description: '',
    category: '',
    isPublished: false,
  });

  const [previewImage, setPreviewImage] = useState(null);
  const fileInputRef = useRef(null);
  const quillRef = useRef(null);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === 'file') {
      const file = files[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreviewImage(reader.result);
        };
        reader.readAsDataURL(file);
      }
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value,
      }));
    }
  };

  // Generate AI content
  const generateWithAI = async () => {
  if (!formData.title) {
    return toast.error('Please enter a title');
  }

  try {
    const { data } = await axios.post('http://localhost:5000/api/blog/generate', {
      prompt: formData.title,
    });

    if (data.success) {
      quillRef.current.getEditor().clipboard.dangerouslyPasteHTML(data.content);
      setFormData((prev) => ({ ...prev, description: data.content }));
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    toast.error(error.message);
  }
};


  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    const imageFile = fileInputRef.current?.files[0];
    if (!imageFile) {
      toast.error('Please upload an image before submitting.');
      return;
    }

    try {
      const blog = {
        title: formData.title,
        subTitle: formData.subTitle,
        description: formData.description,
        category: formData.category,
        isPublished: formData.isPublished,
      };

      const form = new FormData();
      form.append('blog', JSON.stringify(blog));
      form.append('image', imageFile);

      const { data } = await axios.post('/api/blog/add', form, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (data.success) {
        toast.success('✅ Blog uploaded successfully');
        // Reset form
        setFormData({
          title: '',
          subTitle: '',
          description: '',
          category: '',
          isPublished: false,
        });
        setPreviewImage(null);
        fileInputRef.current.value = null;
        await fetchBlogs();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error('❌ ' + error.message);
    }
  };

  return (
    <div className="p-6 sm:p-10 max-w-3xl mx-auto bg-white shadow-lg rounded-2xl">
      <h2 className="text-3xl font-bold text-indigo-700 mb-8 text-center">📝 Add New Blog</h2>
      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Title */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter blog title"
            className="w-full px-4 py-2 border border-gray-300 rounded-md"
            required
          />
        </div>

        {/* Subtitle */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Subtitle</label>
          <input
            type="text"
            name="subTitle"
            value={formData.subTitle}
            onChange={handleChange}
            placeholder="Enter subtitle"
            className="w-full px-4 py-2 border border-gray-300 rounded-md"
            required
          />
        </div>

        {/* Description with ReactQuill */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Description (HTML)</label>
          <ReactQuill
            ref={quillRef}
            theme="snow"
            value={formData.description}
            onChange={(value) => setFormData((prev) => ({ ...prev, description: value }))}
            className="bg-white"
          />
          <button
            type="button"
            onClick={generateWithAI}
            className="mt-2 px-3 py-1 text-sm font-medium bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
          >
            Generate with AI
          </button>
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md"
            required
          >
            <option value="">-- Select Category --</option>
            {blogCategories
              .filter((category) => category !== 'All')
              .map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
          </select>
        </div>

        {/* Image Upload */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Upload Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleChange}
            ref={fileInputRef}
            className="hidden"
          />
          <div
            onClick={() => fileInputRef.current.click()}
            className="cursor-pointer border border-dashed border-gray-300 rounded-md h-48 w-full flex items-center justify-center bg-gray-50 hover:bg-gray-100 transition"
          >
            {previewImage ? (
              <img src={previewImage} alt="Preview" className="h-full w-full object-cover rounded-md" />
            ) : (
              <span className="text-gray-400 font-medium">📷 Click to upload image</span>
            )}
          </div>
        </div>

        {/* Publish Toggle */}
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            name="isPublished"
            checked={formData.isPublished}
            onChange={handleChange}
            className="accent-indigo-600"
          />
          <span className="text-sm text-gray-700 font-medium">Publish Now</span>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-md shadow-md"
        >
          🚀 Upload Blog
        </button>
      </form>
    </div>
  );
};

export default AddBlog;
