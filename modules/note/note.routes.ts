import { authMiddleware } from "../middleware/auth.middleware"
import { validationMiddleware } from "../middleware/validation.middleware"
import * as noteController from "./note.controller"
import { Router } from "express"
import { createNoteSchema, updateNoteSchema } from "./note.schema"
const router=Router()

/**
 * @swagger
 * /notes:
 *   get:
 *     summary: Получить список всех заметок пользователя (с пагинацией)
 *     tags: [Notes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *     responses:
 *       200:
 *         description: Список заметок получен успешно
 */

router.get("/",authMiddleware,noteController.getAllNote)
/**
 * @swagger
 * /notes/{id}:
 *   get:
 *     summary: Получить конкретную заметку по ID
 *     tags: [Notes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Заметка найдена
 *       404:
 *         description: Заметка не найдена или нет доступа
 */

router.get("/:id",authMiddleware,noteController.getNoteById)
/**
 * @swagger
 * /notes:
 *   post:
 *     summary: Создать новую заметку
 *     tags: [Notes]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, content]
 *             properties:
 *               title:
 *                 type: string
 *                 example: "Купить продукты"
 *               content:
 *                 type: string
 *                 example: "Молоко, хлеб, сыр"
 *     responses:
 *       201:
 *         description: Заметка успешно создана
 *       401:
 *         description: Не авторизован
 */

router.post("/",authMiddleware,validationMiddleware(createNoteSchema),noteController.createNote)
/**
 * @swagger
 * /notes/{id}:
 *   patch:
 *     summary: Обновить заметку по ID
 *     tags: [Notes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *     responses:
 *       200:
 *         description: Заметка успешно обновлена
 *       404:
 *         description: Заметка не найдена или нет доступа
 */

router.put("/:id",authMiddleware,validationMiddleware(updateNoteSchema),noteController.updateNote)
/**
 * @swagger
 * /notes/{id}:
 *   delete:
 *     summary: Удалить заметку по ID
 *     tags: [Notes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Заметка удалена
 *       404:
 *         description: Заметка не найдена или нет доступа
 */

router.delete("/:id",authMiddleware,noteController.deleteNote)

export default router