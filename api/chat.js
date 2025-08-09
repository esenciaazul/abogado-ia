export default async function handler(req, res) {
  // Solo aceptamos peticiones POST
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método no permitido" });
  }

  try {
    // Extraemos la propiedad 'prompt' del cuerpo de la petición
    const { prompt } = req.body;

    // Validamos que 'prompt' no esté vacío
    if (!prompt) {
      return res.status(400).json({ error: "Falta el prompt" });
    }

    // Respuesta simulada de la IA
    const respuesta = `Hola, soy tu abogado IA y esta es mi respuesta a: ${prompt}`;

    // Enviamos la respuesta
    res.status(200).json({ respuesta });
  } catch (error) {
    // Capturamos errores y los enviamos
    res.status(500).json({ 
      error: "Error en el servidor", 
      detalle: error.message 
    });
  }
}
