const express = require('express');

const app = express();
const router = express.Router();
const port = process.env.PORT || 3000;

router.get('/songs', (req, res) => {
  const song = {
    title: 'Uptown Funk',
    artist: 'Bruno Mars',
    popularity: 10,
    releaseYear: 2014,
    genre: ['Funk', 'Boogie'],
  };

  res.json(song);
});app.use(express.json());

router.post('/songs', (req, res) => {
  console.log(req.body);
  res.sendStatus(201);
});
app.use('/api', router);

app.listen(port, () => {
  console.log(`Songs API listening on port ${port}`);
});