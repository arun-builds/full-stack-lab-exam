import express from 'express'
import { connectDB } from './config/db'
import { generateShortUrl, redirectUrl, updateUrl } from './controllers/controllers'

const app = express()
app.use(express.json())

await connectDB()



app.post('/shortUrl', generateShortUrl)


app.get("/:shortId", redirectUrl)

app.patch("/:shortId", updateUrl)

app.listen(3000, () => {
    console.log("Server started on 3000")
})