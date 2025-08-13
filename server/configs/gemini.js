const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

// Initialize Gemini AI with API key
const ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Function to generate AI content
const generateAIContent = async (prompt) => {
  try {
    const model = ai.getGenerativeModel({ model: "gemini-1.5-flash" }); // You can also use "gemini-1.5-pro"
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = await response.text();
    return text;
  } catch (err) {
    console.error("AI Error:", err.message);
    return "AI generation failed.";
  }
};

module.exports = generateAIContent;
