import api from "./api";

// JSON Server-backed demo authentication. Production apps should use a secure auth API.
export async function registerUser(payload) {
  const email = payload.email.trim().toLowerCase();
  const existing = await api.get(`/users?email=${encodeURIComponent(email)}`);
  if (existing.data.length) throw new Error("An account with this email already exists.");
  const response = await api.post("/users", {
    name: payload.name.trim(), email, career: payload.career,
    password: payload.password, role: "user",
    preferences: { emailNotifications: true, interviewReminders: true, followupReminders: false },
    createdAt: new Date().toISOString(),
  });
  return response.data;
}

export async function loginUser({ email, password }) {
  const response = await api.get(`/users?email=${encodeURIComponent(email.trim().toLowerCase())}`);
  const user = response.data.find((item) => item.password === password);
  if (!user) throw new Error("Invalid email or password.");
  return user;
}

export async function updateUser(userId, changes) {
  const response = await api.patch(`/users/${userId}`, changes);
  return response.data;
}

export async function changeUserPassword(userId, currentPassword, nextPassword) {
  const response = await api.get(`/users/${userId}`);
  if (response.data.password !== currentPassword) throw new Error("Current password is incorrect.");
  await api.patch(`/users/${userId}`, { password: nextPassword });
}

export async function deleteUser(userId) {
  await api.delete(`/users/${userId}`);
}
