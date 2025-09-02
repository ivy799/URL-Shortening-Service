import { PrismaClient } from "@prisma/client";
import { errorResponse, successResponse } from "../utils/response.js";
import crypto from "crypto";

const prisma = new PrismaClient();

export const getShorten = async (req, res) => {
    try {
        const { shortCode } = req.params;
        
        console.log("Searching for shortCode:", shortCode);
        
        const shortenUrl = await prisma.urls.findUnique({
            where: { shortCode: shortCode }
        });
        
        console.log("Found URL:", shortenUrl);
        
        if (!shortenUrl) {
            return errorResponse(res, 404, "URL not found");
        }
        return successResponse(res, shortenUrl);
    } catch (error) {
        console.error("Database error:", error);
        return errorResponse(res, 500, error.message);
    }
};

export const getShortens = async (req, res) => {
    try {
        const urls = await prisma.urls.findMany();
        return successResponse(res, urls);
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

export const createShorten = async (req, res) => {
    try {
        const { url } = req.body;
        if (!url) {
            return errorResponse(res, 400, "URL is required");
        }
        const hash = crypto.createHash("sha256").update(url).digest("hex").slice(0, 5);
        const newUrl = await prisma.urls.create({
            data: {
                url,
                shortCode: hash
            }
        });
        return successResponse(res, newUrl, 201);
    } catch (error) {
        if (error.code === "P2002") {
            return errorResponse(res, 409, "URL already exists");
        }
        return errorResponse(res, 500, error.message);
    }
};

export const updateShorten = async (req, res) => {
    try {
        const { shortCode } = req.params;
        const { url } = req.body;
        if (!url) {
            return errorResponse(res, 400, "URL is required");
        }
        
        const existingUrl = await prisma.urls.findUnique({
            where: { shortCode: shortCode }
        });
        
        if (!existingUrl) {
            return errorResponse(res, 404, "URL not found");
        }
        
        const hash = crypto.createHash("sha256").update(url).digest("hex").slice(0, 5);
        const updatedUrl = await prisma.urls.update({
            where: { shortCode: shortCode },
            data: {
                url,
                shortCode: hash,
                updatedAt: new Date()
            }
        });
        return successResponse(res, updatedUrl);
    } catch (error) {
        if (error.code === "P2002") {
            return errorResponse(res, 409, "Short code already exists");
        }
        return errorResponse(res, 500, error.message);
    }
};

export const deleteShorten = async (req, res) => {
    try {
        const { shortCode } = req.params;
        
        const existingUrl = await prisma.urls.findUnique({
            where: { shortCode: shortCode }
        });
        
        if (!existingUrl) {
            return errorResponse(res, 404, "URL not found");
        }
        
        await prisma.urls.delete({
            where: { shortCode: shortCode }
        });
        return successResponse(res, { message: "URL deleted" });
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};