import express from 'express';
import path from 'path';
const app = express();
import { fileURLToPath } from 'url';
import methodOverride from 'method-override';
import mainDB from './config/dbConn.js';
import { name } from 'ejs';
const port = process.env.PORT || 8080;
import listingRouter from './routes/listingRoutes.js';
mainDB();

// setup --filename --dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//Body Parser Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));

//Router level middleware
app.use('/listings', listingRouter);

//Ejs Setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '/views'));

//Basic route
app.get('/', (req, res) => {
  res.status(200).json({ name: 'Hello world' });
});

//listing
app.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});
