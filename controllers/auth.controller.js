import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "clave-secreta";

const login = (req, res) => {
  const { username, password } = req.body;

  // Ejemplo simple: usuario/clave fijo
  if (username === "admin" && password === "admin") {
    const payload = { userId: 1, role: "admin" };
    const token = jwt.sign(payload, SECRET, { expiresIn: "1h" });

    return res.json({ token });
  }

  res.status(401).json({ error: "Credenciales inválidas" });
};

const profile = (req, res) => {
  res.json({
    message: "Perfil privado",
    user: req.user,
  });
};

export { login, profile };
