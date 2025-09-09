module.exports = app => {
    const teachers = require("../controllers/teacher.controller.js");
  
    var router = require("express").Router();
  
    // Crear un nuevo Profesor
    router.post("/create/", teachers.create);
  
    // Obtener todos los Profesores activos
    router.get("/", teachers.findAll);
  
    // Obtener un solo Profesor con id_teacher
    router.get("/:id_teacher", teachers.findOne);
  
    // Actualizar un Profesor con id_teacher
    router.put("/:id_teacher", teachers.update);
  
    // Cambiar estado de un Profesor
    router.put("/:id_teacher/status", teachers.updateStatus);
  
    app.use('/api/teachers', router);
};