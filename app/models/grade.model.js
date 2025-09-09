module.exports = (sequelize, Sequelize) => {
  const Grade = sequelize.define("Grade", {
    id_grade: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    id_student: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: { model: "students", key: "id_student" }
    },
    id_course: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: { model: "courses", key: "id_course" }
    },
    nota: {
      type: Sequelize.DECIMAL(5,2),
      allowNull: false
    },
    estado: {
      type: Sequelize.ENUM("activo","inactivo"),
      defaultValue: "activo"
    }
  }, {
    tableName: "grades",
    timestamps: false
  });

  return Grade;
};