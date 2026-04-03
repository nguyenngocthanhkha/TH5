const express = require('express');
const app = express();
const port = 3001;

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

// dùng routes
const postRoutes = require('./routes/postRoutes');
app.use('/', postRoutes);

app.listen(port, () => {
    console.log(`http://localhost:${port}`);
});