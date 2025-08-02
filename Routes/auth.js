const express = require('express');
const router = express.Router();

const users = [];

router.post('/register', (req, res) => {
  const { name, password } = req.body;

  if (!name || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  const existUser = users.find(user => user.name === name);
  if (existUser) {
    return res.status(409).json({ message: "User already exists" });
  }

  users.push({ name, password });
  res.status(201).json({ message: "Registered successfully" });
});

router.post('/login', (req, res) => {
  const { name, password } = req.body;

  const user = users.find(user => user.name === name && user.password === password);
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  res.json({ message: "Login successfully" });
});

module.exports = router;
