module.exports = app => {
    const assignments = require("../controllers/assignment.controller.js");
  
    var router = require("express").Router();
  
    // Crear una nueva Asignación
    router.post("/create/", assignments.create);
  
    // Obtener todas las Asignaciones activas
    router.get("/", assignments.findAll);
  
    // Obtener una sola Asignación con id_assignment
    router.get("/:id_assignment", assignments.findOne);
  
    // Actualizar una Asignación con id_assignment
    router.put("/:id_assignment", assignments.update);
  
    // Cambiar estado de una Asignación
    router.put("/:id_assignment/status", assignments.updateStatus);
  
    app.use('/api/assignments', router);
};