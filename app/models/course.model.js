module.exports = (sequelize, Sequelize) => {
    const Course = sequelize.define('Course', {
        id_course: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nombre: {
            type: Sequelize.STRING(100),
            allowNull: false
        },
        codigo: {
            type: Sequelize.STRING(20),
            allowNull: false,
            unique: true
        },
        semestre: {
            type: Sequelize.STRING(20),
            allowNull: false
        },
        creditos: {
            type: Sequelize.INTEGER,
            defaultValue: 3
        },
        estado: {
            type: Sequelize.ENUM("activo", "inactivo", "completado"),
            defaultValue: "activo"
        },
        id_teacher: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: 'teachers',
                key: 'id_teacher'
            }
        }
    }, {
        tableName: 'courses',
        timestamps: false
    });

    return Course;
};