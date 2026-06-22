require("dotenv").config();
const express = require("express");
const cors = require("cors");
const passport = require("./auth/google.auth");
const sequelize = require("./config/db");

const movieRoutes = require("./routes/movie.routes");
const errorMiddleware = require("./middlewares/error.middleware");

const app = express();

app.use(cors());
app.use(express.json());
app.use(passport.initialize());

// GOOGLE LOGIN
app.get(
  "/auth/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

app.get(
  "/auth/google/callback",
  passport.authenticate("google", { session: false }),
  (req, res) => {
    res.json({
      message: "Login exitoso",
      token: req.user.token,
    });
  }
);

// ROUTES PROTEGIDAS
app.use("/movies", movieRoutes);

// ERROR HANDLER
app.use(errorMiddleware);

// CONEXIÓN DB + SERVER
sequelize
  .authenticate()
  .then(() => {
    console.log("DB conectada");
    app.listen(3000, () => console.log("Servidor en puerto 3000"));
  })
  .catch((err) => console.error(err));