import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/user.js';  // Asegúrate que la ruta y modelo son correctos

const SECRET = process.env.JWT_SECRET || 'clave-secreta';

// Registro de usuario
export const register = async (req, res) => {
  const { first_name, last_name, email, password } = req.body;

  if (!first_name || !last_name || !email || !password) {
    return res.status(400).json({ error: "Todos los campos son obligatorios" });
  }

  try {
    // Verificar si ya existe el usuario por email
    const userExists = await User.findOne({ where: { email } });
    if (userExists) {
      return res.status(400).json({ error: "Usuario ya registrado con ese email" });
    }

    // Hashear la contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    // Crear usuario nuevo
    const newUser = await User.create({
      first_name,
      last_name,
      email,
      password: hashedPassword
    });

    res.status(201).json({ message: "Usuario registrado exitosamente", user: { id: newUser.id, email: newUser.email } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al registrar el usuario" });
  }
};

// Login
export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email y contraseña son obligatorios" });
  }

  try {
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ error: "Credenciales inválidas" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Credenciales inválidas" });
    }

    const payload = { userId: user.id, email: user.email };
    const token = jwt.sign(payload, SECRET, { expiresIn: "1h" });

    res.json({ token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al iniciar sesión" });
  }
};

// Perfil privado, requiere middleware JWT que cargue req.user
export const profile = (req, res) => {
  res.json({
    message: "Perfil privado",
    user: req.user,  // req.user viene del middleware de autenticación JWT
  });
};
