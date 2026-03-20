const { Router } = require('express');
const controllers = require('../controllers');
const upload = require('../cloudinaryconfig');

const router = Router();

router.get('/', (req, res) => res.send('¡Bienvenido al API de Recetas!'));

router.get('/recetas', controllers.getAllRecetas);
router.post('/recetas', upload.single('imagen'), controllers.createReceta);
router.get('/recetas/:id', controllers.getRecetaById);

// 👇 AQUÍ ESTÁ EL MICRÓFONO PARA ATRAPAR EL ERROR 👇
router.put('/recetas/:id', (req, res, next) => {
    const subirFoto = upload.single('imagen');
    
    subirFoto(req, res, function (err) {
        if (err) {
            // ¡Aquí lo atrapamos con las manos en la masa!
            console.log("🚨 ¡ALERTA EN CLOUDINARY!:", err);
            return res.status(500).json({ error: "Fallo al subir foto", detalle: err.message });
        }
        // Si todo sale perfecto, dejamos que pase al controlador
        next();
    });
}, controllers.updateReceta);
// 👆 FIN DEL MICRÓFONO 👆

router.delete('/recetas/:id', controllers.deleteReceta);

module.exports = router;
