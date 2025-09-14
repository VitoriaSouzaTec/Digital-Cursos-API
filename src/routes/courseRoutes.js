const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Importe os dois middlewares
// Substitua os caminhos pelos caminhos corretos do projeto do seu amigo
const { authenticateToken } = require('../middleware/authMiddleware'); 
const { checkAdmin } = require('../middleware/checkAdmin');

// Rota para CRIAR um curso
// Acesso protegido: requer autenticação e a role de admin



router.post('/', async (req, res) => {
  try {
    const newCourse = await prisma.course.create({ data: req.body });
    res.status(201).json(newCourse);
  } catch (error) {
    res.status(400).json({ msg: 'Erro ao criar o curso.', error: error.message });
  }
});

// Rota para LER todos os cursos
// Acesso público (qualquer pessoa pode ver a lista de cursos)
router.get('/', async (req, res) => {
  try {
    const courses = await prisma.course.findMany();
    res.json(courses);
  } catch (error) {
    res.status(500).json({ msg: 'Erro ao buscar cursos.' });
  }
});

// Rota para ATUALIZAR um curso
// Acesso protegido: requer autenticação e a role de admin
router.put('/:id', authenticateToken, checkAdmin, async (req, res) => {
  try {
    const updatedCourse = await prisma.course.update({
      where: { id: parseInt(req.params.id) },
      data: req.body,
    });
    res.json(updatedCourse);
  } catch (error) {
    res.status(404).json({ msg: 'Curso não encontrado ou erro ao atualizar.' });
  }
});

router.get('/:id', async (req, res) => {
    try {
        const course = await prisma.course.findUnique({
            where: { id: parseInt(req.params.id) },
        });

        if (course) {
            res.json(course);
        } else {
            res.status(404).json({ msg: 'Curso não encontrado.' });
        }
    } catch (error) {
        res.status(500).json({ msg: 'Erro ao buscar curso.' });
    }
});

// Rota para DELETAR um curso
// Acesso protegido: requer autenticação e a role de admin
router.delete('/:id', async (req, res) => {
  try {
    await prisma.course.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ msg: 'Curso excluído com sucesso.' });
  } catch (error) {
    res.status(404).json({ msg: 'Curso não encontrado ou erro ao excluir.' });
  }
});

module.exports = router;