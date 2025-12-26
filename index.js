const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());

function getUsers() {
  const data = fs.readFileSync("users.json", "utf8");
  return data ? JSON.parse(data) : [];
}

function saveUsers(users) {
  fs.writeFileSync("users.json", JSON.stringify(users, null, 2));
}

app.post("/user", (req, res) => {
  const users = getUsers();
  const { name, age, email } = req.body;

  if (users.find(u => u.email === email)) {
    return res.json({ message: "Email already exists." });
  }

  users.push({ id: users.length + 1, name, age, email });
  saveUsers(users);

  res.json({ message: "User added successfully." });
});

app.patch("/user/:id", (req, res) => {
  const users = getUsers();
  const user = users.find(u => u.id == req.params.id);

  if (!user) {
    return res.json({ message: "User ID not found." });
  }

  if (req.body.name) user.name = req.body.name;
  if (req.body.age) user.age = req.body.age;
  if (req.body.email) user.email = req.body.email;

  saveUsers(users);
  res.json({ message: "User age updated successfully." });
});

app.delete("/user/:id", (req, res) => {
  const users = getUsers();
  const index = users.findIndex(u => u.id == req.params.id);

  if (index === -1) {
    return res.json({ message: "User ID not found." });
  }

  users.splice(index, 1);
  saveUsers(users);

  res.json({ message: "User deleted successfully." });
});

app.get("/user/getByName", (req, res) => {
  const users = getUsers();
  const user = users.find(u => u.name === req.query.name);

  if (!user) {
    return res.json({ message: "User name not found." });
  }

  res.json(user);
});

app.get("/user", (req, res) => {
  res.json(getUsers());
});

app.get("/user/filter", (req, res) => {
  const users = getUsers();
  const result = users.filter(u => u.age >= req.query.minAge);

  if (result.length === 0) {
    return res.json({ message: "no user found" });
  }

  res.json(result);
});

app.get("/user/:id", (req, res) => {
  const users = getUsers();
  const user = users.find(u => u.id == req.params.id);

  if (!user) {
    return res.json({ message: "User not found." });
  }

  res.json(user);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
