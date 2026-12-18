
import axios from "axios";

const API = "http://localhost:3000/users";

// Get all users
export const getUsers = async () => {
  const response = await axios.get(API);
  return response.data;
};

// Register user
export const registerUser = async (userData) => {
  const response = await axios.post(API, userData);
  return response.data;
};

// Login user
export const loginUser = async (email, password) => {
  const users = await getUsers();

  const enteredEmail = email.trim().toLowerCase();

  const matchedUser = users.find(
    (user) =>
      user.email?.trim().toLowerCase() === enteredEmail
  );

  if (!matchedUser) {
    throw new Error("Email not found");
  }

  if (String(matchedUser.password).trim() !== password.trim()) {
    throw new Error("Incorrect password");
  }

  return [matchedUser];
};

// Get user by ID
export const getUserById = async (id) => {
  const response = await axios.get(`${API}/${id}`);
  return response.data;
};
