const { DataTypes } = require('sequelize');
const sequelize = require('../db.js');

const UserMovie = sequelize.define('UserMovie', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    kinopoiskId: { type: DataTypes.INTEGER, allowNull: false },
    status: { type: DataTypes.STRING, allowNull: false },
    title: { type: DataTypes.STRING },
    poster: { type: DataTypes.STRING },
    year: { type: DataTypes.INTEGER },
    rating: { type: DataTypes.FLOAT },
});


module.exports = UserMovie;