const authService = require('./auth.service');
const { loginSchema } = require('./auth.validation');

async function login(req, res, next) {
  try {
    const data = loginSchema.parse(req.body);

    const result = await authService.login(data);

    return res.status(200).json(result);
  } catch (error) {
    return next(error);
  }
}

async function me(req, res, next) {
  try {
    const user = await authService.getMe(req.user.userId);

    return res.status(200).json(user);
  } catch (error) {
    return next(error);
  }
}

function logout(req, res) {
  return res.status(200).json({
    message: 'Logout successful',
  });
}

module.exports = {
  login,
  me,
  logout,
};