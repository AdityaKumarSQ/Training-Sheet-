import express from "express";
import { mkdir } from "fs";
import fs from "fs/promises";
import path from "path";
import multerRouter from "./route/multer.route.js"
const app = express();


//app.use(express.json({ limit: "16kb" }));



//Read a single file  
// const fileread= async()=>{
//    try {
//      const data = await fs.readFile("./data/data1.txt",'utf8');

//     console.log("file content :", data);
//    } catch (error) { 
//     console.error("Error reading file:", error);
//    }
// };

// fileread();



//Read a multiple files at a same time

// const fileReadMul= async ()=>{
// try {
//     const files = [
//        "./data/data1.txt",
//        "./data/data2.txt",
//        "./data/data3.txt",
//     ]
//      const results = await Promise.all(
//             files.map((file) => fs.readFile(file, "utf8"))
//         );

//         results.forEach((data, index) => {
//             console.log(`File ${index + 1} Content:`);
//             console.log(data);
//         });
// } catch (error) {
//     console.error("Error reading file:", error);
// }
// };
// fileReadMul(); 



//Write date in  a file (delete the old data and then write  a new data (wipes all existing data and then rewrite it ) )
// const writefile= async()=>{
//     try {
//         //write a text into a file  
//         const writeDate =await fs.writeFile("./data/data1.txt","hello World!",'utf8'); 

//           // Write JSON  data(by  creating a json file)
//     // const data = { name: 'John', age: 30, city: 'New York' };
//     // await fs.writeFile('data.json', JSON.stringify(data, null, 2), 'utf8');
//     } catch (error) {
//       console.error("Error writing  file:", error);   
//     }
// }
// writefile();



//append a new data into existing file (means add data into old files its does not wipes all the data into  a files )

//  async function appendfile(){
//     try {
//         const data = {
//             name: "Aditya",
//             age: 25,
//             city: "Noida"
//         };

//          const append=await fs.appendFile("./data/data1.txt",JSON.stringify(data, null, 2) + "\n","utf8")
//          console.log("File append success");
//     } catch (error) {
//         console.error("Error appending file:", error); 
//     }
//  };

// appendfile();


//delete a file 


// const deleteAFile = async()=>{

//     try {
//          await fs.access("./data/data3.txt");
//          await fs.unlink("./data/data3.txt");
//          console.log('File deleted successfully');
//     } catch (error) {
//        console.error("Error deleteing file:", error);  
//     }
// }


// deleteAFile();



//Creating a directories(folder)

// const creatingDirectories = async()=>{
//     try {
//         await fs.mkdir("./data/newfolder3");
//          console.log("Directory created successfully!");
//     } catch (error) {
//         console.error("Error creating directory:", error.message);
        
//     }
// }
// creatingDirectories();

//*//

// //deleteing  a directories(folder) 
// async function deleteDirectoreis() {
//     try {
//         //access the file  for check the  folder is exists or not 
//       const stats=  await fs.stat("./data/newfolder3");
//       if (!stats.isDirectory()) {
//     console.log('Path is not a directory');
//     return;
// }
// //delete the directories
// await fs.rm("./data/newfolder3", {
//     recursive: true, //  Deletes the directory and all files/subdirectories inside it
//      force: true    //Does not throw an error if the target does not exist
     
// });
//         console.log("Directory deleted successfully!");
//     } catch (error) {
//         console.error("Error deleting directory:", error.message);
//     }
// }

// deleteDirectoreis();


//*//



// Serve uploaded files
app.use("/uploads", express.static(path.resolve("uploads")));

// Mount upload routes
app.use("/api", multerRouter);

app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Server is working fine"
    });
});



app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.method} ${req.originalUrl} not found`
    });
});

app.use((err, req, res) => {
    console.error(err);

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
});
const PORT = 4000;
app.listen(PORT,(req,res)=>{
    console.log(`Server is running on ${PORT}`);
    
})