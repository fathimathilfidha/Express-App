import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import hbs from 'hbs'


const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)


const app = express()
const port = 4000


app.set('view engine', 'hbs')
app.set('views', path.join(__dirname, 'views'))
app.use(express.static(path.join(__dirname, 'public')))


// Routes
app.get('/', (req, res) => res.render('home'))
app.get('/about', (req, res) => res.render('about'))
app.get('/contact', (req, res) => res.render('contact'))


app.listen(port, () => console.log(`Server running at http://localhost:${port}`))