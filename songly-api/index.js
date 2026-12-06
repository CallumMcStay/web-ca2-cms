import dotenv from 'dotenv';
import express from 'express';
import songsRouter from './api/songs';
import './db';
import cors from 'cors';
import artistsRouter from './api/artists';
import authenticate from './authenticate';

dotenv.config();

const errHandler = (err, req, res, next) => {
  if(process.env.NODE_ENV === 'production') {
    return res.status(500).send(`Something went wrong!`);
  }
  res.status(500).send(`Hey!! You caught the error. Heres the details: ${err.stack}`);
};

const app = express();
const port = process.env.PORT;

app.use(cors());

app.use(express.static('public'));

app.use(express.json());

app.use('/api/songs', authenticate, songsRouter);
app.use('/api/artists', artistsRouter);

app.use(errHandler);

app.listen(port, () => {
  console.info(`Server running at ${port}`)
});