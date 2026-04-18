const express = require("express");
const app = express();
const cors = require("cors");
const morgan = require("morgan");
const ticketRoutes = require("./routes/ticket.routes");
const notificationRoutes = require("./routes/notification.routes");
const errorHandler = require("./middlewares/errorHandler");

app.use(express.json()); 
app.use(cors()); 
app.use(morgan("dev")); 

app.use("/tickets", ticketRoutes);
app.use("/notifications", notificationRoutes);

app.get("/", (req, res) => {
    res.send("¡Bienvenido a la API RESTful!");
});

// Middleware de manejo de errores (debe ir después de las rutas)
app.use(errorHandler);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
