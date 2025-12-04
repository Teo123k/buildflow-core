"use server";

export async function sendToDevAgent(message: string) {
  const url = `${process.env.NEXT_PUBLIC_URL}/api/dev-agent`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      messages: [{ role: "user", content: message }],
    }),
    cache: "no-store",
  });

  const data = await res.json();
  return data.reply || "No response.";
}

