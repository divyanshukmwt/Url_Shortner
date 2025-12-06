const mongoose = require("mongoose");

const UrlSchema = new mongoose.Schema({
  shortId: String,
  longUrl: String,
});

module.exports = mongoose.model("Url", UrlSchema);
