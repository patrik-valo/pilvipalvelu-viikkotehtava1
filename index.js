const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
res.send('<h1>Hello from Render.com!</h1><p>This is a Node Express app.</p>');
});

app.listen(port, () => {
console.log(`App is running on port ${port}`);
});
