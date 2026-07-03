const express = require('express')
const path = require('path')
const articleRouter = require("./backend/routes/articles")
const Article = require('./backend/models/article')
const mongoose = require('mongoose')
const methodOverride = require('method-override')
require('dotenv').config()

const app = express()

// MongoDB connection - works for both local and production
const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/bharatInternDatabase'

mongoose.connect(mongoURI)
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch(err => {
    console.error('❌ MongoDB connection error:', err.message)
    console.log('💡 Make sure MongoDB is running or set MONGODB_URI environment variable')
  })

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'backend', 'views'))
app.use(express.urlencoded({ extended: false }))
app.use(methodOverride('_method'))

app.get('/', async (req, res) => {
  try {
    const articles = await Article.find().sort({ createdAt: 'desc' })
    res.render('articles/index', { articles: articles })
  } catch (error) {
    console.error('Error fetching articles:', error)
    res.render('articles/index', { articles: [] })
  }
})

app.use('/articles', articleRouter)

const PORT = process.env.PORT || 5016
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`)
  console.log(`📱 Access your blog at: http://localhost:${PORT}`)
})
