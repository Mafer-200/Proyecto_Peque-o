const db = require("../models");
const Course = db.Course;
const Op = db.Sequelize.Op;

// Crear un nuevo Curso
exports.create = (req, res) => {
    if (!req.body.nombre) {
        res.status(400).send({ message: "El nombre no puede estar vacío!" });
        return;
    }

    const course = {
        nombre: req.body.nombre,
        codigo: req.body.codigo,
        semestre: req.body.semestre,
        creditos: req.body.creditos ? req.body.creditos : 3,
        id_teacher: req.body.id_teacher,
        estado: req.body.estado ? req.body.estado : "activo"
    };

    Course.create(course)
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al crear el curso."
            });
        });
};

// Obtener todos los cursos
exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    const condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null;

    Course.findAll({ 
        where: condition,
        include: [{
            model: db.Teacher,
            attributes: ['id_teacher', 'nombre', 'apellido', 'especialidad']
        }]
    })
    .then(data => res.send(data))
    .catch(err => {
        res.status(500).send({
            message: err.message || "Ocurrió un error al obtener los cursos."
            });
        });
};

// Obtener un curso por ID
exports.findOne = (req, res) => {
    const id_course = req.params.id_course;

    Course.findByPk(id_course, {
        include: [{
            model: db.Teacher,
            attributes: ['id_teacher', 'nombre', 'apellido', 'especialidad']
        }]
    })
    .then(data => {
        if (data) res.send(data);
        else res.status(404).send({ message: "Curso no encontrado" });
    })
    .catch(err => {
        res.status(500).send({
            message: "Error al obtener curso con id=" + id_course
        });
    });
};

// Actualizar un curso por ID
exports.update = (req, res) => {
    const id_course = req.params.id_course;

    Course.update(req.body, { where: { id_course } })
        .then(num => {
            if (num == 1) {
                res.send({ message: "Curso actualizado correctamente." });
            } else {
                res.send({ message: `No se pudo actualizar el curso con id=${id_course}. Quizá no se encontró.` });
            }
        })
        .catch(err => {
            res.status(500).send({ message: "Error al actualizar curso con id=" + id_course });
        });
};

// Cambiar estado de un curso
exports.updateStatus = (req, res) => {
    const id_course = req.params.id_course;
    const { estado } = req.body;

    if (!estado) {
        return res.status(400).send({ message: "El campo estado es requerido." });
    }

    Course.update({ estado }, { where: { id_course } })
        .then(num => {
            if (num == 1) {
                res.send({ message: `Estado del curso actualizado a ${estado} correctamente.` });
            } else {
                res.send({ message: `No se pudo actualizar el estado del curso con id=${id_course}.` });
            }
        })
        .catch(err => {
            res.status(500).send({ message: "Error al actualizar estado del curso con id=" + id_course });
        });
};

// Obtener todos los cursos activos
exports.findAllActive = (req, res) => {
    Course.findAll({ 
        where: { estado: "activo" },
        include: [{
            model: db.Teacher,
            attributes: ['id_teacher', 'nombre', 'apellido', 'especialidad']
        }]
    })
    .then(data => res.send(data))
    .catch(err => {
        res.status(500).send({ message: err.message || "Ocurrió un error al obtener cursos activos." });
    });
};