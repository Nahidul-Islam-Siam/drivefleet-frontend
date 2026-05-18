export const SERVER_URL =
  process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000";

export async function createServerSession(user) {
  if (!user?.email) {
    return null;
  }

  const response = await fetch(`${SERVER_URL}/jwt`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({
      email: user.email,
      name: user.name,
      photoURL: user.image || user.photoURL,
    }),
  });

  if (!response.ok) {
    throw new Error("Could not create secure server session");
  }

  return response.json();
}

export async function clearServerSession() {
  await fetch(`${SERVER_URL}/logout`, {
    method: "POST",
    credentials: "include",
  });
}
