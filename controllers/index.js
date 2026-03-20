const models = require("../database/models");

const createReceta = async (req, res) => {
  try {
    const datosReceta = { ...req.body };
    
   if(req.file){datosReceta.imagen = req.file.path;}


    const receta = await models.Receta.create(req.body);
    return res.status(201).json({ receta });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

const getAllRecetas = async (req, res) => {
  try {
    const recetas = await models.Receta.findAll();
    return res.status(200).json({ recetas });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

const getRecetaById = async (req, res) => {
  try {
    const receta = await models.Receta.findByPk(req.params.id);
    if (!receta) return res.status(404).json({ error: 'Receta no encontrada' });
    return res.status(200).json({ receta });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
const updateReceta = async (req, res) => {
  try {
    const { id } = req.params;
    const datosNuevos = { ...req.body };

    if (req.file) {
      datosNuevos.imagen = req.file.path; // El link de Cloudinary
    }

    // CHISMOSO 1: Revisamos qué llegó
    console.log("--- 1. DATOS RECIBIDOS PARA EL ID", id, "---");
    console.log(datosNuevos);

    // Intentamos actualizar en la base de datos
    const actualizados = await models.Receta.update(datosNuevos, {
      where: { id: id }
    });

    // CHISMOSO 2: Si pasa de aquí, la base de datos no fue el problema
    console.log("--- 2. RESULTADO DE BD ---", actualizados);

    res.status(200).json({ mensaje: "¡Actualizado con éxito!" });

  } catch (error) {
    // CHISMOSO 3: Quitamos la mordaza al error
    console.error("--- ❌ 3. EL ERROR REAL ES: ---");
    console.error(error); // Usamos console.error sin texto extra para ver el detalle completo
    
    res.status(500).json({ error: error.message });
  }
};

const deleteReceta = async (req, res) => {
  try {
    const receta = await models.Receta.findByPk(req.params.id);
    if (!receta) return res.status(404).json({ error: 'Receta no encontrada' });
    await receta.destroy();
    return res.status(200).json({ message: 'Receta eliminada con éxito' });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createReceta,
  getAllRecetas,
  getRecetaById,
  updateReceta,
  deleteReceta
};
