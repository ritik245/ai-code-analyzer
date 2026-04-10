const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

async function checkModels() {
  const apiKey = "AIzaSyA7ghYUy7PbGUfKVI12W77LlOCHZ0RVHW8";
  if (!apiKey) {
    console.error("No API key found.");
    return;
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  try {
    // We'll try to list models. Note: listModels is not always directly exposed
    // like this in all SDK versions, but let's try a simple generation test.
    console.log("Testing Gemini API connection...");
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent("Say 'API is working'");
    console.log("Success! Response:", result.response.text());
  } catch (error) {
    console.error("API Error details:");
    console.error("Message:", error.message);
    if (error.status) console.error("Status:", error.status);
  }
}

checkModels();
