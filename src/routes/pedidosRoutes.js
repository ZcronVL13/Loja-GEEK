import { Router } from "express";
import { autenticar } from "../middlewares/auth.js";
import { listarPedidos, criarPedido } from "../controllers/pedidosController.js";

const router = Router();

router.use(autenticar);
router.get("/", listarPedidos);
router.post("/", criarPedido);

export default router;
