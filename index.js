const express = require('express');
const multer = require('multer');
const upload = multer({dest: 'uploads/'});


const app = express();  

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post('/upload', upload.single('file', function (req, res) {
    res.json({file: req.file})
}))

app.listen(3000, '0.0.0.0',() => {
    console.log(`Server is running on http://localhost:3000`);
});


