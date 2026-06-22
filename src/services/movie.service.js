const Movie = require("../models/movie.model");

class MovieService {
  async findAll() {
    return await Movie.findAll();
  }

  async findById(id) {
    return await Movie.findByPk(id);
  }

  async create(data) {
    return await Movie.create(data);
  }

  async update(id, data) {
    return await Movie.update(data, { where: { film_id: id } });
  }

  async delete(id) {
    return await Movie.destroy({ where: { film_id: id } });
  }

  async rentMovie(id, qty) {
    const movie = await Movie.findByPk(id);

    if (!movie) throw new Error("Película no existe");
    if (movie.inventory < qty) throw new Error("Sin stock disponible");

    movie.inventory -= qty;
    await movie.save();

    return movie;
  }
}

module.exports = new MovieService();