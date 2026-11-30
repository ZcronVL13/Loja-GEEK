import { Router } from 'express';
import { autenticar } from '../middlewares/auth.js';
import { listarProdutos, criarProduto } from '../controllers/produtosController.js';

const router = Router();

router.get('/', listarProdutos);
router.post('/', autenticar, criarProduto);

export default router;
