const jwt = require("jsonwebtoken");


const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (email !== process.env.ADMIN_EMAIL || password !== process.env.ADMIN_PASSWORD) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    const token = jwt.sign({ email }, process.env.JWT_SECRET);
    return res.json({ success: true, message: "Logged in successfully", token });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

module.exports = { adminLogin }; // ✅ Correct CommonJS export
