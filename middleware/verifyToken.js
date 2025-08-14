import jwt from 'jsonwebtoken';

export default function verifyToken(req, res, next) {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({ message: 'No token, acceso denegado' });
  }

  const token = authHeader.split(' ')[1]; // "Bearer TOKEN"

  if (!token) {
    return res.status(401).json({ message: 'No token, acceso denegado' });
  }

  try {
    // Depuración: ver si la clave existe
    console.log('JWT_SECRET usado en verifyToken:', process.env.JWT_SECRET);
    console.log('Token recibido:', token);

    const secret = process.env.JWT_SECRET || 'tu_secreto';
    const decoded = jwt.verify(token, secret);
    req.user = decoded; // Guardamos info del usuario
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Token inválido' });
  }
}
