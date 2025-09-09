const express = require("express");
const router = express.Router();
const axios = require("axios");

const API_BASE = process.env.MARVEL_API_BASE;
const API_KEY = process.env.MARVEL_API_KEY;

router.get("/characters", async (req, res) => {
  try {
    const { limit = 100, skip = 0, name } = req.query;
    const { data } = await axios.get(`${API_BASE}/characters`, {
      params: {
        apiKey: API_KEY,
        limit: limit,
        skip: skip,
        name: name,
      },
    });
    return res.status(200).json(data);
  } catch (error) {
    console.log(error.response);
    return res.status(500).json({ message: error.message });
  }
});

router.get("/character/:characterId", async (req, res) => {
  try {
    const { characterId } = req.params;
    const { data } = await axios.get(`${API_BASE}/character/${characterId}`, {
      params: { apiKey: API_KEY },
    });
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

router.get("/comics", async (req, res) => {
  try {
    const { limit = 100, skip = 0, title, sort } = req.query;
    const { data } = await axios.get(`${API_BASE}/comics`, {
      params: {
        apiKey: API_KEY,
        limit: limit,
        skip: skip,
        title: title,
        sort: sort,
      },
    });

    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

router.get("/comic/:comicId", async (req, res) => {
  try {
    const { comicId } = req.params;
    const { data } = await axios.get(`${API_BASE}/comic/${comicId}`, {
      params: { apiKey: API_KEY },
    });
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

router.get("/comics/by-character/:characterId", async (req, res) => {
  try {
    const { characterId } = req.params;
    const { data } = await axios.get(`${API_BASE}/comics/${characterId}`, {
      params: { apiKey: API_KEY },
    });
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

module.exports = router;
