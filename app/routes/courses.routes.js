module.exports = app => {
    const courses = require("../controllers/course.controller.js");
  
    var router = require("express").Router();
  
    // Crear un nuevo Curso
    router.post("/create/", courses.create);
  
    // Obtener todos los Cursos activos
    router.get("/", courses.findAll);
  
    // Obtener un solo Curso con id_course
    router.get("/:id_course", courses.findOne);
  
    // Actualizar un Curso con id_course
    router.put("/:id_course", courses.update);
  
    // Cambiar estado de un Curso
    router.put("/:id_course/status", courses.updateStatus);
  
    app.use('/api/courses', router);
};