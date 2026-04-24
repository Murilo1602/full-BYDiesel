const prisma = require('../data/prisma')


const cadastrarPeca = async (req, res) => {
  try {
    const { nome, marca, categoria, preco, imagem } = req.body

    const peca = await prisma.peca.create({
      data: {
        nome,
        marca,
        categoria,
        preco: Number(preco),
        imagem
      }
    })

    res.status(201).json(peca)
  } catch (err) {
    res.status(500).json({ erro: err.message })
  }
}


const listarPecas = async (req, res) => {
  try {
    const pecas = await prisma.peca.findMany()
    res.json(pecas)
  } catch (err) {
    res.status(500).json({ erro: err.message })
  }
}

const buscarPeca = async (req, res) => {
  try {
    const { id } = req.params

    const peca = await prisma.peca.findUnique({
      where: { id: Number(id) }
    })

    res.json(peca)
  } catch (err) {
    res.status(500).json({ erro: err.message })
  }
}


const atualizarPeca = async (req, res) => {
  try {
    const { id } = req.params
    const { nome, marca, categoria, preco, imagem } = req.body

    const peca = await prisma.peca.update({
      where: { id: Number(id) },
      data: {
        nome,
        marca,
        categoria,
        preco: Number(preco),
        imagem
      }
    })

    res.json(peca)
  } catch (err) {
    res.status(500).json({ erro: err.message })
  }
};


const deletarPeca = async (req, res) => {
  try {
    const { id } = req.params

    await prisma.peca.delete({
      where: { id: Number(id) }
    })

    res.json({ mensagem: "Peça deletada" })
  } catch (err) {
    res.status(500).json({ erro: err.message })
  }
};

module.exports = {
    cadastrarPeca,
    buscarPeca,
    listarPecas,
    atualizarPeca,
    deletarPeca
};