import express from 'express';
import Student from '../models/student.js';
import { createStudents, getAllStudents } from '../Controllers/studentController.js';

const studentRouter = express.Router()

studentRouter.get("/",getAllStudents)

studentRouter.post("/",createStudents)

export default studentRouter