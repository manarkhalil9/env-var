const express =  require('express');

const app = express();

require('dotenv').config();

app.get('/', (req, res) => {
    res.send('the server is running');
});

app.listen(3000, () => {
    console.log(`the secret is ${process.env.SECRET_PASS}`)
    console.log('the app is listening on port 3000');
});

