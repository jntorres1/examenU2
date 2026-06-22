const service = require("../services/movie.service");

exports.getAll = async (req, res, next) => {
  try {
    const data = await service.findAll();
    res.json(data);
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const data = await service.findById(req.params.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const data = await service.create(req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const data = await service.update(req.params.id, req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const data = await service.delete(req.params.id);
    res.json({ message: "Eliminado", data });
  } catch (err) {
    next(err);
  }
};

exports.rent = async (req, res, next) => {
  try {
    const result = await service.rentMovie(
      req.params.id,
      req.body.quantity
    );

    res.json({
      message: "Alquiler exitoso",
      result,
    });
  } catch (err) {
    next(err);
  }
};