import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
import { checkBasicAuth } from "./middleware/checkBasicAuth";

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/schistes", async (req: Request, res: Response) => {
  try {
    const url = `http://localhost:3022/api/schistes${req.path === "/" ? "" : req.path}`;
    const response = await fetch(url, {
      method: req.method,
      headers: { "Content-Type": "application/json" },
      body: ["POST", "PUT", "PATCH"].includes(req.method) ? JSON.stringify(req.body) : undefined
    });
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (error) {
    res.status(502).json({ error: "Schiste indisponible" });
  }
});

app.post("/voitures/*path", checkBasicAuth);
app.delete("/voitures/*path", checkBasicAuth);

app.use("/voitures", async (req: Request, res: Response) => {
  try {
    const query = req.url.includes("?") ? req.url.split("?")[1] : "";
    const path = req.path === "/" ? "" : req.path;
    const url = `http://localhost:1992/voitures${path}${query ? "?" + query : ""}`;
    const response = await fetch(url, {
      method: req.method,
      headers: { "Content-Type": "application/json" },
      body: ["POST", "PUT", "PATCH"].includes(req.method) ? JSON.stringify(req.body) : undefined
    });
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (error) {
    res.status(502).json({ error: "voitures indisponible" });
  }
});

app.get("/", (_req, res) => {
  res.json({ message: "API Gateway test : ok" });
});

app.listen(PORT, () => {
  console.log(`Gateway su le port ${PORT}`);
});



