export default function handler(req, res) {
  const { password } = req.query;
  const correctPassword = process.env.PASSCODE;

  if (password === correctPassword) {
    return res.status(200).json({ success: true });
  } else {
    return res.status(401).json({ success: false });
  }
}
