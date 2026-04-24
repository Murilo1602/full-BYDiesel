const express = require('express')
const router = express.Router()

const {
    cadastrarPeca,
    listarPecas,
    buscarPeca,
    atualizarPeca,
    deletarPeca} = require("../controllers/pecas.controller")

router.post('/cadastrar', cadastrarPeca)
router.get('/listar', listarPecas)
router.get('/buscar/:id', buscarPeca)
router.put('/atualizar/:id', atualizarPeca)
router.delete('/deletar/:id', deletarPeca)

module.exports = router