// Registration and login logic. Accounts are kept on the device with
// AsyncStorage, which is enough for this learning project. A production app
// would use a real backend (for example Firebase Authentication) instead.
import AsyncStorage from '@react-native-async-storage/async-storage';

const USERS_KEY = 'users';
const CURRENT_USER_KEY = 'userDetails';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Simple non-cryptographic hash so the password is not stored as plain text.
function hashPassword(password) {
  let hash = 5381;
  for (let i = 0; i < password.length; i += 1) {
    hash = (hash * 33) ^ password.charCodeAt(i);
  }
  return `h${(hash >>> 0).toString(16)}`;
}

async function getUsers() {
  const raw = await AsyncStorage.getItem(USERS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function validateSignup({ username, email, password }) {
  if (!username.trim() || !email.trim() || !password) {
    return 'Please fill in username, email and password.';
  }
  if (username.trim().length < 3) {
    return 'Username must be at least 3 characters long.';
  }
  if (!EMAIL_PATTERN.test(email.trim())) {
    return 'Please enter a valid email address.';
  }
  if (password.length < 6) {
    return 'Password must be at least 6 characters long.';
  }
  return null;
}

export async function registerUser({ username, email, password }) {
  const validationError = validateSignup({ username, email, password });
  if (validationError) throw new Error(validationError);

  const users = await getUsers();
  const normalizedEmail = email.trim().toLowerCase();
  if (users.some((user) => user.email === normalizedEmail)) {
    throw new Error('An account with this email already exists. Please log in instead.');
  }
  if (users.some((user) => user.username.toLowerCase() === username.trim().toLowerCase())) {
    throw new Error('This username is already taken. Please choose another one.');
  }

  const newUser = {
    id: Date.now().toString(),
    username: username.trim(),
    email: normalizedEmail,
    password: hashPassword(password),
    createdAt: new Date().toISOString(),
  };
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
  return newUser;
}

export async function loginUser({ email, password }) {
  if (!email.trim() || !password) {
    throw new Error('Please enter your email and password.');
  }
  const users = await getUsers();
  const user = users.find((item) => item.email === email.trim().toLowerCase());
  if (!user || user.password !== hashPassword(password)) {
    throw new Error('Invalid email or password. Please try again.');
  }
  const details = { id: user.id, username: user.username, email: user.email };
  await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(details));
  return details;
}

export async function getCurrentUser() {
  const raw = await AsyncStorage.getItem(CURRENT_USER_KEY);
  return raw ? JSON.parse(raw) : null;
}

export async function updateCurrentUser(changes) {
  const current = await getCurrentUser();
  if (!current) throw new Error('No user is logged in.');
  const username = (changes.username ?? current.username).trim();
  if (username.length < 3) throw new Error('Username must be at least 3 characters long.');

  const updated = { ...current, username };
  const users = await getUsers();
  const nextUsers = users.map((user) => (user.id === current.id ? { ...user, username } : user));
  await AsyncStorage.multiSet([
    [CURRENT_USER_KEY, JSON.stringify(updated)],
    [USERS_KEY, JSON.stringify(nextUsers)],
  ]);
  return updated;
}

export async function logoutUser() {
  await AsyncStorage.removeItem(CURRENT_USER_KEY);
}
