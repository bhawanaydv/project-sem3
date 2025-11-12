import multer from "multer";
import path from "path";
import {fileURLToPath} from "url";
import fs from "fs";
import e from "express";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const tempPath = path.join(__dirname,"../public/temp/")
if(!fs.existsSync(tempPath)){
    fs.mkdirSync(tempPath,{recursive:true});
}

const sanitize = (str)=>str.replace(/[^a-zA-Z0-9]/g,"_")

const storage = multer.diskStorage({
    //where to save
    destination:(req,file,cb)=>cb(null,tempPath),
    //how to name the file 
    filename: (Req,file,cb)=>{
        //get filename without extension 
        const name = sanitize(path.parse(file.originalname).name)
        //gets extension (like .jpg)
        const ext = path.extname(file.originalname)

        //ensure uniqueness by appending timestamp
        const filename = `${name}_${Date.now()}${ext}`

        //pass the multer 
        cb(null,filename);

    },
})
export default storage;