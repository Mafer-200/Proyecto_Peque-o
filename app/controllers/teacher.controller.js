const db = require("../models");
const Teacher = db.Teacher;
const Op = db.Sequelize.Op;

// Crear un nuevo Profesor
exports.create = (req, res) => {
    if (!req.body.nombre) {
        res.status(400).send({ message: "El nombre no puede estar vacío!" });
        return;
    }

    const teacher = {
        nombre: req.body.nombre,
        apellido: req.body.apellido,
        email: req.body.email,
        especialidad: req.body.especialidad,
        telefono: req.body.telefono,
        estado: req.body.estado ? req.body.estado : "activo"
    };

    Teacher.create(teacher)
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al crear el profesor."
            });
        });
};

// Obtener todos los profesores
exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    const condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null;

    Teacher.findAll({ where: condition })
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al obtener los profesores."
            });
        });
};

// Obtener un profesor por ID
exports.findOne = (req, res) => {
    const id_teacher = req.params.id_teacher;

    Teacher.findByPk(id_teacher)
        .then(data => {
            if (data) res.send(data);
            else res.status(404).send({ message: "Profesor no encontrado" });
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al obtener profesor con id=" + id_teacher
            });
        });
};

// Actualizar un profesor por ID
exports.update = (req, res) => {
    const id_teacher = req.params.id_teacher;

    Teacher.update(req.body, { where: { id_teacher } })
        .then(num => {
            if (num == 1) {
                res.send({ message: "Profesor actualizado correctamente." });
            } else {
                res.send({ message: `No se pudo actualizar el profesor con id=${id_teacher}. Quizá no se encontró.` });
            }
        })
        .catch(err => {
            res.status(500).send({ message: "Error al actualizar profesor con id=" + id_teacher });
        });
};

// Cambiar estado de un profesor
exports.updateStatus = (req, res) => {
    const id_teacher = req.params.id_teacher;
    const { estado } = req.body;

    if (!estado) {
        return res.status(400).send({ message: "El campo estado es requerido." });
    }

    Teacher.update({ estado }, { where: { id_teacher } })
        .then(num => {
            if (num == 1) {
                res.send({ message: `Estado del profesor actualizado a ${estado} correctamente.` });
            } else {
                res.send({ message: `No se pudo actualizar el estado del profesor con id=${id_teacher}.` });
            }
        })
        .catch(err => {
            res.status(500).send({ message: "Error al actualizar estado del profesor con id=" + id_teacher });
        });
};

// Obtener todos los profesores activos
exports.findAllActive = (req, res) => {
    Teacher.findAll({ where: { estado: "activo" } })
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({ message: err.message || "Ocurrió un error al obtener profesores activos." });
        });
};