import { prisma } from "../../prisma";
import { Router } from "express";
import { checkToken } from "../middlewares/checkToken";

const prisma = new PrismaClient();

export const voituresRouter = Router();

voituresRouter.get("/", checkToken(), async (req, res) => {
    try {
        const voitures = await prisma.voiture.findMany();
        res.json(voitures);
    } catch (error) {
        res.status(500).send("erreur du serveur");
    }
});

voituresRouter.get("/:id", checkToken(), async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const voiture = await prisma.voiture.findFirst({ where: { id: id } });
        res.json(voiture);
    } catch (error) {
        res.status(500).send("erreur du serveur");
    }
});



voituresRouter.post("/", checkToken, async (req, res) => {
    try {
        const { name, price } = req.body.data;
        if (!name || !price) {
            res.status(400).send("Missing required information");
        }
        else {
            const newVoiture = await prisma.voiture.create({
                data: {
                    name,
                    price
                }
            });
            res.json(newVoiture);
        }
    } catch (error) {
        res.status(500).send("erreur du serveur");
    }
});

voituresRouter.patch("/:id", checkToken, async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { name, price } = req.body.data;
        const actual = await prisma.voiture.findFirst({ where: { id: id } });
        if (actual) {
            const updatedVoiture = await prisma.voiture.update({
                where: { id: id },
                data: {
                    name: name || actual.name,
                    price: price || actual.price
                }
            });
            res.json(updatedVoiture);
        }
        else {
            res.status(404).send("Voiture not found");
        }
    } catch (error) {
        res.status(500).send("erreur du serveur");
    }
});


voituresRouter.delete("/:id", checkToken, async (req, res) => {
    try {
        const actual = await prisma.voiture.findFirst({ where: { id: parseInt(req.query.id as string) } });
        if (actual) {
            await prisma.voiture.delete({ where: { id: parseInt(req.query.id as string) } });
            res.json(actual);
        }
        else {
            res.status(404).send("Voiture not found");
        }
    } catch (error) {
        res.status(500).send("erreur du serveur");
    }
});