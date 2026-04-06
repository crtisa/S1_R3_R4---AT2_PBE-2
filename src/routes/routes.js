import { Router } from "express";

import categoriaRoutes from "./categoriaRoutes.js";
import produtosRoutes from "./produtoRoutes.js"

const routes = Router();

routes.use('/categorias', categoriaRoutes);
routes.use('/produtos', produtosRoutes);

export default routes;