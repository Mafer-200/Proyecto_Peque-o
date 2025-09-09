module.exports = app => {
    const grades = require("../controllers/grade.controller.js");
  
    var router = require("express").Router();
  
    // Crear una nueva Calificación
    router.post("/create/", grades.create);
  
    // Obtener todas las Calificaciones
    router.get("/", grades.findAll);
  
    // Obtener una sola Calificación con id_grade
    router.get("/:id_grade", grades.findOne);
  
    // Actualizar una Calificación con id_grade
    router.put("/:id_grade", grades.update);
  
    // Obtener calificaciones por estudiante y curso
    router.get("/student/:id_student/course/:id_course", grades.findByStudentAndCourse);
  
    app.use('/api/grades', router);
};