const bcrypt = require("bcrypt");

const {
  createUser,
  findUserByEmail,
} = require("../models/userModel");

const generateAccessToken = require("../utils/generateAccessToken");
const generateRefreshToken = require("../utils/generateRefreshToken");

const registerUser = async (username, email, password) => {

  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    throw new Error("Email already registered");
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const user = await createUser(
    username,
    email,
    passwordHash
  );

  const accessToken = generateAccessToken(user);

  const refreshToken = generateRefreshToken(user);

  return {
    user,
    accessToken,
    refreshToken,
  };
};

const loginUser = async (email, password) => {

  const user = await findUserByEmail(email);

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const isPasswordCorrect = await bcrypt.compare(
    password,
    user.password_hash
  );

  if (!isPasswordCorrect) {
    throw new Error("Invalid email or password");
  }

  const accessToken = generateAccessToken(user);

  const refreshToken = generateRefreshToken(user);

  return {
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      xp: user.xp,
      level: user.level,
    },
    accessToken,
    refreshToken,
  };
};

module.exports = {
  registerUser,
  loginUser,
};