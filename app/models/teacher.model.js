module.exports = (sequelize, Sequelize) => {
    const Teacher = sequelize.define('Teacher', {
        id_teacher: {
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
        especialidad: {
            type: Sequelize.STRING(100),
            allowNull: false
        },
        telefono: {
            type: Sequelize.STRING(20),
            allowNull: true
        },
        estado: {
            type: Sequelize.ENUM("activo", "suspendido"),
            defaultValue: "activo"
        },
        fechaContratacion: {
            type: Sequelize.DATE,
            defaultValue: Sequelize.NOW
        }
    }, {
        tableName: 'teachers',
        timestamps: false
    });

    return Teacher;
};