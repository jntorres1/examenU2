const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Movie = sequelize.define("film", {
  film_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
  },
  title: DataTypes.STRING,
  description: DataTypes.TEXT,
  rental_rate: DataTypes.FLOAT,
}, {
  tableName: "film",
  timestamps: false,
});

module.exports = Movie;