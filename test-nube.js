delete process.env.CLOUDINARY_URL;

const cloudinary = require('cloudinary').v2;

// Pon las 3 piezas que sacaste de tu URL maestra
cloudinary.config({
  cloud_name: 'dhrrvvuux', // Tu nube
  api_key: '834385268391922', 
  api_secret: 'tdqceMCCdOBRJ-ZjpFeAobO_DC4'
});

const pixelBase64 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

console.log("🚀 Inyectando un pixel mágico desde la memoria...");

cloudinary.uploader.upload(pixelBase64, { 
  upload_preset: "recetario" 
})
.then(result => {
  console.log("✅ ¡BINGO! LA BODEGA RECIBIÓ EL PIXEL.");
  console.log("Aquí está tu link:", result.secure_url);
})
.catch(error => {
  console.log("❌ FALLÓ (403). Definitivamente es la cuenta.");
  console.log(error);
});
