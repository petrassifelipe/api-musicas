import mongoose from "mongoose";
import { bandaSchema } from "./Banda.js"

const musicaSchema = new mongoose.Schema({
    id: { type: mongoose.Schema.Types.ObjectId },
    titulo: { type: String, required: true },
    album: { type: String },
    preco: { type: Number },
    banda: bandaSchema
}, { versionKey: false })

const musica = mongoose.model("musicas", musicaSchema)

export default musica