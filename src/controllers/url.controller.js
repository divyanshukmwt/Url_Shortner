// controllers/url.controller.js
const urlModel = require("../model/url.model"); // keep your existing path
const { nanoid } = require("nanoid");

async function shortenUrl(req, res) {
  try {
    const longUrl = req.body.longUrl;
    const shortId = nanoid(6);

    await urlModel.create({ shortId, longUrl });
    
    res.send({ shortUrl: `http://localhost:3000/url/${shortId}` });
  } catch (err) {
    console.error("shorten error:", err);
    res.status(500).json({ error: "Server error" });
  }
}

async function redirectUrl(req, res) {
  try {
    const id = req.params.id;
    console.log("Redirect request for id=", id); // debug

    const url = await urlModel.findOne({ shortId: id });

    if (!url) return res.send("URL not found");

    res.redirect(url.longUrl);
  } catch (err) {
    console.error("redirect error:", err);
    res.status(500).send("Server error");
  }
}

module.exports = {
  shortenUrl,
  redirectUrl,
};
