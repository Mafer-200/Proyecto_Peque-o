const db = require("../models");
const Student = db.Student;
const Op = db.Sequelize.Op;

// Crear un nuevo Estudiante
exports.create = (req, res) => {
    if (!req.body.nombre) {
        res.status(400).send({ message: "El nombre no puede estar vacío!" });
        return;
    }

    const student = {
        nombre: req.body.nombre,
        apellido: req.body.apellido,
        email: req.body.email,
        carnet: req.body.carnet,
        telefono: req.body.telefono,
        estado: req.body.estado ? req.body.estado : "activo"
    };

    Student.create(student)
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al crear el estudiante."
            });
        });
};

// Obtener todos los estudiantes
exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    const condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null;

    Student.findAll({ where: condition })
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al obtener los estudiantes."
            });
        });
};

// Obtener un estudiante por ID
exports.findOne = (req, res) => {
    const id_student = req.params.id_student;

    Student.findByPk(id_student)
        .then(data => {
            if (data) res.send(data);
            else res.status(404).send({ message: "Estudiante no encontrado" });
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al obtener estudiante con id=" + id_student
            });
        });
};

// Actualizar un estudiante por ID
exports.update = (req, res) => {
    const id_student = req.params.id_student;

    Student.update(req.body, { where: { id_student } })
        .then(num => {
            if (num == 1) {
                res.send({ message: "Estudiante actualizado correctamente." });
            } else {
                res.send({ message: `No se pudo actualizar el estudiante con id=${id_student}. Quizá no se encontró.` });
            }
        })
        .catch(err => {
            res.status(500).send({ message: "Error al actualizar estudiante con id=" + id_student });
        });
};

// Cambiar estado de un estudiante
exports.updateStatus = (req, res) => {
    const id_student = req.params.id_student;
    const { estado } = req.body;

    if (!estado) {
        return res.status(400).send({ message: "El campo estado es requerido." });
    }

    Student.update({ estado }, { where: { id_student } })
        .then(num => {
            if (num == 1) {
                res.send({ message: `Estado del estudiante actualizado a ${estado} correctamente.` });
            } else {
                res.send({ message: `No se pudo actualizar el estado del estudiante con id=${id_student}.` });
            }
        })
        .catch(err => {
            res.status(500).send({ message: "Error al actualizar estado del estudiante con id=" + id_student });
        });
};

// Obtener todos los estudiantes activos
exports.findAllActive = (req, res) => {
    Student.findAll({ where: { estado: "activo" } })
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({ message: err.message || "Ocurrió un error al obtener estudiantes activos." });
        });
};