module.exports = app => {
    const students = require("../controllers/student.controller.js");
  
    var router = require("express").Router();
  
    // Crear un nuevo Estudiante
    router.post("/create/", students.create);
  
    // Obtener todos los Estudiantes activos
    router.get("/", students.findAll);
  
    // Obtener un solo Estudiante con id_student
    router.get("/:id_student", students.findOne);
  
    // Actualizar un Estudiante con id_student
    router.put("/:id_student", students.update);
  
    // Cambiar estado de un Estudiante
    router.put("/:id_student/status", students.updateStatus);
  
    app.use('/api/students', router);
};