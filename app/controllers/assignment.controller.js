const db = require("../models");
const Assignment = db.Assignment;
const Op = db.Sequelize.Op;

// Crear una nueva Asignación
exports.create = (req, res) => {
    if (!req.body.id_student || !req.body.id_course) {
        res.status(400).send({ message: "El estudiante y curso son requeridos!" });
        return;
    }

    const assignment = {
        id_student: req.body.id_student,
        id_course: req.body.id_course,
        estado: req.body.estado ? req.body.estado : "activo"
    };

    Assignment.create(assignment)
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al crear la asignación."
            });
        });
};

// Obtener todas las asignaciones
exports.findAll = (req, res) => {
    Assignment.findAll({
        include: [
            {
                model: db.Student,
                attributes: ['id_student', 'nombre', 'apellido', 'carnet']
            },
            {
                model: db.Course,
                attributes: ['id_course', 'nombre', 'codigo', 'semestre']
            }
        ]
    })
    .then(data => res.send(data))
    .catch(err => {
        res.status(500).send({
            message: err.message || "Ocurrió un error al obtener las asignaciones."
        });
    });
};

// Obtener una asignación por ID
exports.findOne = (req, res) => {
    const id_assignment = req.params.id_assignment;

    Assignment.findByPk(id_assignment, {
        include: [
            {
                model: db.Student,
                attributes: ['id_student', 'nombre', 'apellido', 'carnet']
            },
            {
                model: db.Course,
                attributes: ['id_course', 'nombre', 'codigo', 'semestre']
            }
        ]
    })
    .then(data => {
        if (data) res.send(data);
        else res.status(404).send({ message: "Asignación no encontrada" });
    })
    .catch(err => {
        res.status(500).send({
            message: "Error al obtener asignación con id=" + id_assignment
        });
    });
};

// Actualizar una asignación por ID
exports.update = (req, res) => {
    const id_assignment = req.params.id_assignment;

    Assignment.update(req.body, { where: { id_assignment } })
        .then(num => {
            if (num == 1) {
                res.send({ message: "Asignación actualizada correctamente." });
            } else {
                res.send({ message: `No se pudo actualizar la asignación con id=${id_assignment}. Quizá no se encontró.` });
            }
        })
        .catch(err => {
            res.status(500).send({ message: "Error al actualizar asignación con id=" + id_assignment });
        });
};

// Cambiar estado de una asignación
exports.updateStatus = (req, res) => {
    const id_assignment = req.params.id_assignment;
    const { estado } = req.body;

    if (!estado) {
        return res.status(400).send({ message: "El campo estado es requerido." });
    }

    Assignment.update({ estado }, { where: { id_assignment } })
        .then(num => {
            if (num == 1) {
                res.send({ message: `Estado de la asignación actualizado a ${estado} correctamente.` });
            } else {
                res.send({ message: `No se pudo actualizar el estado de la asignación con id=${id_assignment}.` });
            }
        })
        .catch(err => {
            res.status(500).send({ message: "Error al actualizar estado de la asignación con id=" + id_assignment });
        });
};

// Obtener todas las asignaciones activas
exports.findAllActive = (req, res) => {
    Assignment.findAll({ 
        where: { estado: "activo" },
        include: [
            {
                model: db.Student,
                attributes: ['id_student', 'nombre', 'apellido', 'carnet']
            },
            {
                model: db.Course,
                attributes: ['id_course', 'nombre', 'codigo', 'semestre']
            }
        ]
    })
    .then(data => res.send(data))
    .catch(err => {
        res.status(500).send({ message: err.message || "Ocurrió un error al obtener asignaciones activas." });
    });
};