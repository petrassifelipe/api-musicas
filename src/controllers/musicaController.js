import musica from "../models/Musica.js";
import { banda } from "../models/Banda.js"

class MusicaController {

    static async listarMusicas(req, res) {
        try {
            const listaMusicas = await musica.find({})
            res.status(200).json(listaMusicas)
        } catch (erro) {
            res.status(500).json({ message: `Erro ao listar músicas`})
        }
    }

    static async listarMusicaPorId(req, res) {
        try {
            const id = req.params.id
            const musicaEncontrada = await musica.findById(id)
            res.status(200).json(musicaEncontrada)
        } catch (erro) {
            res.status(500).json({ message: `Erro ao buscar música` })
        }
    }

    static async cadastrarMusica(req, res) {
        const novaMusica = req.body

        try {
            const bandaEncontrada = await banda.findById(novaMusica.banda)
            const musicaComBanda = { ...novaMusica, banda: { ...bandaEncontrada._doc } }
            const musicaCadastrada = await musica.create(musicaComBanda)
            res.status(201).json({ message: "Criado com sucesso!", musica: musicaCadastrada})
        } catch (erro) {
            res.status(500).json({ message: `${erro.message} - Falha ao cadastrar música}` })
        }
    }

    static async atualizarMusica(req, res) {
        try {
            const id = req.params.id
            await musica.findByIdAndUpdate(id, req.body)
            res.status(200).json({ message: "Música ataulizada"})
        } catch (erro) {
            res.status(500).json({ message: `${erro.message} - Erro ao atualizar a música`})
        }
    }

    static async excluirMusica(req, res) {
        try {
            const id = req.params.id
            await musica.findByIdAndDelete(id)
            res.status(200).json({ message: "Música excluída"})
        } catch (erro) {
            res.status(500).json({ message: `${erro.message} - Erro ao excluir a música`})
        }
    }

    static async listaMusicasBanda(req, res) {
        const nomeBanda = req.query.banda

        try {
            const bandaEncontrada = await banda.findOne({ nome: nomeBanda})
            const musicasBanda = await musica.find({ "banda._id": bandaEncontrada._id })
            res.status(200).json(musicasBanda)
        } catch (erro) {
            res.status(500).json({ message: `${erro.message} - Erro na busca`})
        }
    }
}

export default MusicaController