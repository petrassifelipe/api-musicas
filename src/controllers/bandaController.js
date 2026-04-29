import { banda } from "../models/Banda.js";

class BandaController {

    static async listarBandas(req, res) {
        try {
            const listaBandas = await banda.find({})
            res.status(200).json(listaBandas)
        } catch (erro) {
            res.status(500).json({ message: `Erro ao listar bandas`})
        }
    }

    static async listarBandaPorId(req, res) {
        try {
            const id = req.params.id
            const bandaEncontrada = await banda.findById(id)
            res.status(200).json(bandaEncontrada)
        } catch (erro) {
            res.status(500).json({ message: `Erro ao buscar banda` })
        }
    }

    static async cadastrarBanda(req, res) {
        try {
            const novaBanda = await banda.create(req.body)
            res.status(201).json({ message: "Criado com sucesso!", banda: novaBanda})
        } catch (erro) {
            res.status(500).json({ message: `${erro.message} - Falha ao cadastrar banda}` })
        }
    }

    static async atualizarBanda(req, res) {
        try {
            const id = req.params.id
            await banda.findByIdAndUpdate(id, req.body)
            res.status(200).json({ message: "Banda ataulizada"})
        } catch (erro) {
            res.status(500).json({ message: `${erro.message} - Erro ao atualizar a banda`})
        }
    }

    static async excluirBanda(req, res) {
        try {
            const id = req.params.id
            await banda.findByIdAndDelete(id)
            res.status(200).json({ message: "Banda excluída"})
        } catch (erro) {
            res.status(500).json({ message: `${erro.message} - Erro ao excluir a banda`})
        }
    }
}

export default BandaController