module.exports = (sequelize, Sequelize) => {
    const Assignment = sequelize.define('Assignment', {
        id_assignment: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        id_student: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: 'students',
                key: 'id_student'
            }
        },
        id_course: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: 'courses',
                key: 'id_course'
            }
        },
        fecha_asignacion: {
            type: Sequelize.DATE,
            defaultValue: Sequelize.NOW
        },
        estado: {
            type: Sequelize.ENUM("activo", "inactivo", "completado"),
            defaultValue: "activo"
        }
    }, {
        tableName: 'assignments',
        timestamps: false,
        indexes: [
            {
                unique: true,
                fields: ['id_student', 'id_course']
            }
        ]
    });

    return Assignment;
};