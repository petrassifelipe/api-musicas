import express from "express"
import MusicaController from "../controllers/musicaController.js"

const routes = express.Router()

routes.get("/musicas", MusicaController.listarMusicas)
routes.get("/musicas/busca", MusicaController.listaMusicasBanda)
routes.get("/musicas/:id", MusicaController.listarMusicaPorId)
routes.post("/musicas", MusicaController.cadastrarMusica)
routes.put("/musicas/:id", MusicaController.atualizarMusica)
routes.delete("/musicas/:id", MusicaController.excluirMusica)

export default routes