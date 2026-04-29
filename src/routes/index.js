import express from "express"
import musicas from "./musicasRoutes.js"
import bandas from "./bandasRoutes.js"

const routes = (app) => {
    app.route("/").get((req, res) => res.status(200).send(""))

    app.use(express.json(), musicas, bandas)
}

export default routes