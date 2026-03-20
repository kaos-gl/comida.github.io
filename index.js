require('dotenv').config();

const db =require('./database/models');

const server = require('./server');

const PORT = process.env.PORT || 3300;

db.sequelize.sync({ alter: true }).then(() => {
    console.log("Base de datos sincronizada y actualizada.");
    server.listen(PORT, () => console.log(`Server is live at localhost:${PORT}`));
}).catch(err => {
    console.log("Error al sincronizar la base de datos: ", err);
});
