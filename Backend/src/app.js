import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.status(200).json({
    message: "hello world",
  });
});

app.get("/api/data", (req, res) => {
  const data = {
    id: 1,
    description: "this is description",
  };
  res.status(200).json({
    message: "successfully",
    data,
  });
});

app.get("/api/users", (req, res) => {
  const users = {
    id: 1,
    userName: "mantu kumar",
    password: "1234",
  };

  res.status(200).json({
    message: "data fetched successfully",
    users,
  });
});

export default app;
