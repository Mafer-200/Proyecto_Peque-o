module.exports = (sequelize, Sequelize) => {
    const Student = sequelize.define('Student', {
        id_student: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nombre: {
            type: Sequelize.STRING(100),
            allowNull: false
        },
        apellido: {
            type: Sequelize.STRING(100),
            allowNull: false
        },
        email: {
            type: Sequelize.STRING(100),
            allowNull: false,
            unique: true
        },
        carnet: {
            type: Sequelize.STRING(20),
            allowNull: false,
            unique: true
        },
        telefono: {
            type: Sequelize.STRING(20),
            allowNull: true
        },
        estado: {
            type: Sequelize.ENUM("activo", "inactivo", "suspendido"),
            defaultValue: "activo"
        },
        fecha_creacion: {
            type: Sequelize.DATE,
            defaultValue: Sequelize.NOW
        }
    }, {
        tableName: 'students',
        timestamps: false
    });

    return Student;
};