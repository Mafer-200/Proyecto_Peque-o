const db = require("../models");
const Grade = db.Grade;
const Op = db.Sequelize.Op;

// Crear una nueva Calificación
exports.create = (req, res) => {
    if (!req.body.id_course || !req.body.id_student || !req.body.nota || !req.body.tipo_evaluacion) {
        res.status(400).send({ message: "Todos los campos son requeridos: curso, estudiante, nota y tipo de evaluación!" });
        return;
    }

    const grade = {
        id_course: req.body.id_course,
        id_student: req.body.id_student,
        nota: req.body.nota,
        tipo_evaluacion: req.body.tipo_evaluacion,
        descripcion: req.body.descripcion,
        peso: req.body.peso ? req.body.peso : 1.0
    };

    Grade.create(grade)
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al crear la calificación."
            });
        });
};

// Obtener todas las calificaciones
exports.findAll = (req, res) => {
    Grade.findAll({
        include: [
            {
                model: db.Student,
                attributes: ['id_student', 'nombre', 'apellido', 'carnet']
            },
            {
                model: db.Course,
                attributes: ['id_course', 'nombre', 'codigo', 'semestre']
            }
        ],
        order: [['fecha', 'DESC']]
    })
    .then(data => res.send(data))
    .catch(err => {
        res.status(500).send({
            message: err.message || "Ocurrió un error al obtener las calificaciones."
        });
    });
};

// Obtener una calificación por ID
exports.findOne = (req, res) => {
    const id_grade = req.params.id_grade;

    Grade.findByPk(id_grade, {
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
        else res.status(404).send({ message: "Calificación no encontrada" });
    })
    .catch(err => {
        res.status(500).send({
            message: "Error al obtener calificación con id=" + id_grade
        });
    });
};

// Actualizar una calificación por ID
exports.update = (req, res) => {
    const id_grade = req.params.id_grade;

    Grade.update(req.body, { where: { id_grade } })
        .then(num => {
            if (num == 1) {
                res.send({ message: "Calificación actualizada correctamente." });
            } else {
                res.send({ message: `No se pudo actualizar la calificación con id=${id_grade}. Quizá no se encontró.` });
            }
        })
        .catch(err => {
            res.status(500).send({ message: "Error al actualizar calificación con id=" + id_grade });
        });
};

// Obtener calificaciones por estudiante y curso
exports.findByStudentAndCourse = (req, res) => {
    const id_student = req.params.id_student;
    const id_course = req.params.id_course;

    Grade.findAll({
        where: {
            id_student: id_student,
            id_course: id_course
        },
        include: [
            {
                model: db.Student,
                attributes: ['id_student', 'nombre', 'apellido', 'carnet']
            },
            {
                model: db.Course,
                attributes: ['id_course', 'nombre', 'codigo', 'semestre']
            }
        ],
        order: [['fecha', 'DESC']]
    })
    .then(data => res.send(data))
    .catch(err => {
        res.status(500).send({
            message: "Error al obtener calificaciones para estudiante=" + id_student + " y curso=" + id_course
        });
    });
};