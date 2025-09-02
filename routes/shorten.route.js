import express from "express"
import {
    getShorten,
    getShortens,
    createShorten,
    updateShorten,
    deleteShorten
} from "../controllers/Shorten.controller.js"

const shortenRoutes = express.Router();

shortenRoutes.get("/", getShortens)
shortenRoutes.get("/:shortCode", getShorten)
shortenRoutes.post("/", createShorten)
shortenRoutes.put("/:shortCode", updateShorten)
shortenRoutes.delete("/:shortCode", deleteShorten)

export default shortenRoutes