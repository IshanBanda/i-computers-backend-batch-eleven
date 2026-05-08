import Student from "../models/student.js"

export function getAllStudents(req,res){
        Student.find().then(
            (Student)=>{
                res.json(Student)
            }
        )
    }

export function createStudents(req,res){
    const newStudent = new Student(req.body)
            newStudent.save().then(
                ()=>{
                    res.json({
                        message : "Student added successfully"
                    })
                }
            )
        }