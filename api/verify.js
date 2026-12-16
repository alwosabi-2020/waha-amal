module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const { accessToken } = req.body || {};
  if (!accessToken) return res.status(400).json({ error: "Missing accessToken" });
  try {
    const r = await fetch("https://api.minepi.com/v2/me", {
      headers: { Authorization: "Bearer " + accessToken }
    });
    if (!r.ok) return res.status(401).json({ error: "Invalid token" });
    const me = await r.json();
    return res.status(200).json({ uid: me.uid, username: me.username });
  } catch (e) {
    return res.status(500).json({ error: "Verification failed" });
  }
};
