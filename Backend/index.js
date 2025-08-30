const express = require("express");
const multer = require("multer");
const docxToPDF = require('docx-pdf');
const cors = require("cors")
const path = require("path")
const app = express();
const port = 3000;

//middleware
app.use(cors())
// setting up the file storage
var storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads");
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});

var upload = multer({ storage: storage });

app.post("/convertFile", upload.single("file"), function (req, res, next) {
  try {
        if(!req.file){
            return res.status(400).json({
                message:"No file was upload",
            })
        }
        //Defining output file path
    let outputPath = path.join(__dirname,"files",`${req.file.originalname}.pdf`)
    docxToPDF(req.file.path ,outputPath, (err, result)=> {
      if (err) {
        console.log(err);
        return res.status(500).json({
            message:"Error converting docx to pdf"
        })
      }
      res.download(outputPath, ()=>{
        console.log("file download");
      })
      
    });
  } catch (error) {
    console.log(error)
    res.status(500).json({
        message:"Internal server error",
    })
  }
  // req.file is the `avatar` file
  // req.body will hold the text fields, if there were any
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
