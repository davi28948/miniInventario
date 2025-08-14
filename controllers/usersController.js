// controllers/usersControllers.js
const getUsers = (req, res) => {
  // Datos simulados
  const users = [
    { id: 1, username: 'miguel', email: 'miguel@example.com' },
    { id: 2, username: 'ana', email: 'ana@example.com' },
  ];
  res.json(users);
};

module.exports = {
  getUsers,
};
