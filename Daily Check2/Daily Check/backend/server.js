const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(bodyParser.json());

// Criar tarefa
app.post("/tasks", async (req, res) => {
  const { title, description, startDate, endDate } = req.body;

  const task = await prisma.task.create({
    data: {
      title,
      description,
      startDate: new Date(startDate),
      endDate: new Date(endDate)
    }
  });

  res.json(task);
});

// Listar tarefas
app.get("/tasks", async (req, res) => {
  const tasks = await prisma.task.findMany();
  res.json(tasks);
});

app.listen(3001, () => console.log("Backend rodando na porta 3001"));