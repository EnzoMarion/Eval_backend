import { Request, Response, NextFunction } from "express";

const BASIC_LOGIN = "admin";
const BASIC_PASSWORD = "admin1234";

export const checkBasicAuth = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers["authorization"];

    if (!authHeader || !authHeader.startsWith("Basic ")) {
        res.status(401).json({ error: "Authorization header manquant ou invalide" });
        return;
    }

    const base64 = authHeader.split(" ")[1];
    const decoded = Buffer.from(base64, "base64").toString("utf-8");
    const [login, password] = decoded.split(":");

    if (login !== BASIC_LOGIN || password !== BASIC_PASSWORD) {
        res.status(401).json({ error: "Mauvais identifiants" });
        return;
    }

    next();
};