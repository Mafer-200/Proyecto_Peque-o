// Cargamos la configuración de la base de datos
const dbConfig = require("../config/db.config.js");
// Importamos Sequelize
const Sequelize = require("sequelize");
// Inicializamos Sequelize con los datos de la BD
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  },
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});

// Creamos el objeto db
const db = {};

// Guardamos Sequelize y la instancia
db.Sequelize = Sequelize;
db.sequelize = sequelize;
db.Op = Sequelize.Op;

// Importamos los modelos
db.Student = require("./student.model.js")(sequelize, Sequelize);
db.Teacher = require("./teacher.model.js")(sequelize, Sequelize);
db.Course = require("./course.model.js")(sequelize, Sequelize);
db.Assignment = require("./assignment.model.js")(sequelize, Sequelize);
db.Grade = require("./grade.model.js")(sequelize, Sequelize);

// Relaciones

// Relación Teacher - Course (Un profesor imparte muchos cursos)
db.Teacher.hasMany(db.Course, { 
    foreignKey: 'id_teacher',
    as: 'courses'
});
db.Course.belongsTo(db.Teacher, { 
    foreignKey: 'id_teacher',
    as: 'teacher'
});

// Relación Student - Course (Muchos a muchos a través de Assignment)
db.Student.belongsToMany(db.Course, {
    through: db.Assignment,
    foreignKey: 'id_student',
    otherKey: 'id_course',
    as: 'courses'
});
db.Course.belongsToMany(db.Student, {
    through: db.Assignment,
    foreignKey: 'id_course',
    otherKey: 'id_student',
    as: 'students'
});

// Relaciones directas para Assignment
db.Assignment.belongsTo(db.Student, {
    foreignKey: 'id_student',
    as: 'student'
});
db.Assignment.belongsTo(db.Course, {
    foreignKey: 'id_course',
    as: 'course'
});
db.Student.hasMany(db.Assignment, {
    foreignKey: 'id_student',
    as: 'assignments'
});
db.Course.hasMany(db.Assignment, {
    foreignKey: 'id_course',
    as: 'assignments'
});

// Relaciones para Grade
db.Grade.belongsTo(db.Student, {
    foreignKey: 'id_student',
    as: 'student'
});
db.Grade.belongsTo(db.Course, {
    foreignKey: 'id_course',
    as: 'course'
});
db.Student.hasMany(db.Grade, {
    foreignKey: 'id_student',
    as: 'grades'
});
db.Course.hasMany(db.Grade, {
    foreignKey: 'id_course',
    as: 'grades'
});

// Exportamos db para poder usarlo en otros archivos
module.exports = db;