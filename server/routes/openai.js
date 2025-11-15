import express from "express";
import axios from "axios";
import dotenv from "dotenv";
import { openai } from "../index.js";

dotenv.config();
const router = express.Router();

//* -------------------------------------------------------------------------- */
//*                                   AI Text                                  */
//* -------------------------------------------------------------------------- */
router.post("/text", async (req, res) => {
  try {

    /* -------------------------------------------------------------------------- */
    /*                                Request Body                                */
    /* -------------------------------------------------------------------------- */
    const { 
      text, 
      activeChatId 
    } = req.body;

    /* -------------------------------------------------------------------------- */
    /*                                   Open AI                                  */
    /* -------------------------------------------------------------------------- */
    const response = await openai.createCompletion({
      model: "text-davinci-003",
      prompt: text,
      temperature: 0.5,
      max_tokens: 2048,
      top_p: 1,
      frequency_penalty: 0.5,
      presence_penalty: 0,
    });

    /* -------------------------------------------------------------------------- */
    /*                                 Chat Engine                                */
    /* -------------------------------------------------------------------------- */
    await axios.post(`https://api.chatengine.io/chats/${activeChatId}/messages/`,
      { text: response.data.choices[0].text },
      {
        headers: {
          "Project-ID": process.env.PROJECT_ID,
          "User-Name": process.env.BOT_USER_NAME,
          "User-Secret": process.env.BOT_USER_SECRET,
        },
      }
    );

    /* -------------------------------------------------------------------------- */
    /*                                  Response                                  */
    /* -------------------------------------------------------------------------- */
    res.status(200).json({ text: response.data.choices[0].text });

  } catch (error) {
    console.error("error", error);
    res.status(500).json({ error: error.message });
  }
});

//* -------------------------------------------------------------------------- */
//*                                   AI Code                                  */
//* -------------------------------------------------------------------------- */
router.post("/code", async (req, res) => {
  try {

    /* -------------------------------------------------------------------------- */
    /*                                Request Body                                */
    /* -------------------------------------------------------------------------- */
    const { 
      text, 
      activeChatId 
    } = req.body;

    /* -------------------------------------------------------------------------- */
    /*                                   Open AI                                  */
    /* -------------------------------------------------------------------------- */
    const response = await openai.createCompletion({
      model: "code-davinci-002",
      prompt: text,
      temperature: 0.5,
      max_tokens: 2048,
      top_p: 1,
      frequency_penalty: 0.5,
      presence_penalty: 0,
    });

    /* -------------------------------------------------------------------------- */
    /*                                 Chat Engine                                */
    /* -------------------------------------------------------------------------- */
    await axios.post(`https://api.chatengine.io/chats/${activeChatId}/messages/`,
      { text: response.data.choices[0].text },
      {
        headers: {
          "Project-ID": process.env.PROJECT_ID,
          "User-Name": process.env.BOT_USER_NAME,
          "User-Secret": process.env.BOT_USER_SECRET,
        },
      }
    );

    /* -------------------------------------------------------------------------- */
    /*                                  Response                                  */
    /* -------------------------------------------------------------------------- */
    res.status(200).json({ text: response.data.choices[0].text });

  } catch (error) {
    console.error("error", error.response.data.error);
    res.status(500).json({ error: error.message });
  }
});

//* -------------------------------------------------------------------------- */
//*                         AI Assist (Auto Suggestion)                        */
//* -------------------------------------------------------------------------- */
router.post("/assist", async (req, res) => {
  try {

    /* -------------------------------------------------------------------------- */
    /*                                Request Body                                */
    /* -------------------------------------------------------------------------- */
    const { text } = req.body;

    /* -------------------------------------------------------------------------- */
    /*                                   Open AI                                  */
    /* -------------------------------------------------------------------------- */
    const response = await openai.createCompletion({
      model: "text-davinci-003",
      prompt: `Finish my thought: ${text}`,
      temperature: 0.5,
      max_tokens: 1024,
      top_p: 1,
      frequency_penalty: 0.5,
      presence_penalty: 0,
    });

    /* -------------------------------------------------------------------------- */
    /*                                  Response                                  */
    /* -------------------------------------------------------------------------- */
    res.status(200).json({ text: response.data.choices[0].text });

  } catch (error) {
    console.error("error", error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
