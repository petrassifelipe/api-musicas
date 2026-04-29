import mongoose from "mongoose"

const bandaSchema = new mongoose.Schema({
    id: { type: mongoose.Schema.Types.ObjectId },
    nome: { type: String, required: true },
    nacionalidade: { type: String }
}, { versionKey: false })

const banda = mongoose.model("bandas", bandaSchema)

export { banda, bandaSchema}