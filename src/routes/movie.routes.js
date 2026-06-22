const router = require("express").Router();
const controller = require("../controllers/movie.controller");
const auth = require("../middlewares/auth.middleware");

router.use(auth);

// CRUD
router.get("/", controller.getAll);
router.get("/:id", controller.getById);
router.post("/", controller.create);
router.put("/:id", controller.update);
router.delete("/:id", controller.remove);

// alquiler
router.post("/rent/:id", controller.rent);

module.exports = router;