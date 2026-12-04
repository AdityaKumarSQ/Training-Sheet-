import express from "express";
import upload from "../multer.js";

const router = express.Router();


router.post("/upload", (req, res) => {
    upload.single("image")(req, res, (err) => {

        if (err) {
            return res.status(400).json({
                message: err.message
            });
        }

        if (!req.file) {
            return res.status(400).json({
                message: "Please upload an image"
            });
        }

        res.status(200).json({
            message: "File uploaded successfully",
            file: req.file,
            fileUrl: `/uploads/${req.file.filename}`
        });
    });
});

export default router;
