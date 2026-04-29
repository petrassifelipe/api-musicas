import express from "express"
import BandaController from "../controllers/bandaController.js"

const routes = express.Router()

routes.get("/bandas", BandaController.listarBandas)
routes.get("/bandas/:id", BandaController.listarBandaPorId)
routes.post("/bandas", BandaController.cadastrarBanda)
routes.put("/bandas/:id", BandaController.atualizarBanda)
routes.delete("/bandas/:id", BandaController.excluirBanda)

export default routes