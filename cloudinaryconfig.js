const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');

// 1. Ponemos tus llaves maestras de Cloudinary
cloudinary.config({
  cloud_name: 'dqyrfvrnj',
  api_key: '979325756768374',
  api_secret: 'WAptWbmLYTKi_mhzwwdbjANtbdE'
});

// 2. Le decimos dónde y cómo guardar las fotos
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'recetario', // Así se llamará la carpeta en tu nube
    upload_preset: "recetario",
    allowedFormats: ['jpg', 'png', 'jpeg', 'webp'] // Solo aceptamos imágenes
  },
});

// 3. Creamos el "cartero" que usaremos en las rutas
const upload = multer({ storage: storage });

module.exports = upload;
// --- EL DETECTOR DE FANTASMAS ---
console.log("☁️ Nube en memoria:", cloudinary.config().cloud_name);
console.log("🔑 API Key en memoria:", cloudinary.config().api_key);
// --------------------------------
