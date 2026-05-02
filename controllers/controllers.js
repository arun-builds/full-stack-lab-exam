import { Url } from "../models/models"
import { generateRandomId } from "../utils/generateRandomId"

export const generateShortUrl = async (req, res) => {
    const { longUrl } = req.body
    try {
        const existing = await Url.findOne({ longUrl })
        if (existing) {
            return res.json("utl doesnt exist")
        }
        const shortUrl = generateRandomId()
        const doc = await Url.create({ longUrl, shortUrl })
        return res.json(doc)
    } catch (e) {
        console.error("Internal Server error", e)
        return res.status(500).json("Internal server error")
    }
}

export const redirectUrl = async (req, res) => {
    const shortUrl = req.params.shortId
    try {
        const result = await Url.findOne({ shortUrl })
        if (!result) {
            return res.status(404).json("Short url doesnt exitst")
        }
        return res.redirect(result.longUrl)
    } catch (e) {
        console.error("Internal server error", e)
        return res.status(500).json("Internal server error")
    }
}

export const updateUrl = async (req, res) => {
    const { shortId } = req.params
    const { longUrl } = req.body
    if (!longUrl) {
        return res.status(400).json({ error: "longUrl is required" })
    }
    try {
        const updated = await Url.findOneAndUpdate(
            { shortUrl: shortId },
            { $set: { longUrl } },
            { new: true },
        )
        if (!updated) {
            return res.status(404).json({ error: "Short url does not exist" })
        }
        return res.json({
            shortUrl: updated.shortUrl,
            longUrl: updated.longUrl,
        })
    } catch (e) {
        console.error("Internal server error", e)
        return res.status(500).json({ error: "internal server error" })
    }
}
