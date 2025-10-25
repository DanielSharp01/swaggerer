import express from "express";
import { useSwaggerer } from "swaggerer";

const app = express();

app.use(
  "/api/docs",
  useSwaggerer({
    title: "My API Documentation",
    description: "A simple API for managing users and posts",
    version: "1.0.0",
    endpoints: [
      {
        method: "GET",
        path: "/api/users",
        description: "Get all users",
        responses: {
          200: "Array of user objects",
        },
      },
      {
        method: "POST",
        path: "/api/users",
        description: "Create a new user",
        body: {
          name: "string",
          email: "string",
        },
        responses: {
          201: "Created user object",
        },
      },
      {
        method: "GET",
        path: "/api/posts",
        description: "Get all posts",
        responses: {
          200: "Array of post objects",
        },
      },
    ],
    servers: [
      {
        url: "http://localhost:3000",
        description: "Development server",
      },
    ],
  })
);

// Sample API routes
app.get("/api/users", (req, res) => {
  res.json([
    { id: 1, name: "John Doe", email: "john@example.com" },
    { id: 2, name: "Jane Smith", email: "jane@example.com" },
  ]);
});

app.get("/api/posts", (req, res) => {
  res.json([
    { id: 1, title: "Hello World", content: "First post" },
    { id: 2, title: "Second Post", content: "Another post" },
  ]);
});

app.post("/api/users", express.json(), (req, res) => {
  res.status(201).json({
    id: Date.now(),
    ...req.body,
    created: new Date().toISOString(),
  });
});

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the API",
    ui: "http://localhost:3000/ui",
    endpoints: {
      users: "http://localhost:3000/api/users",
      posts: "http://localhost:3000/api/posts",
    },
  });
});

const port = 3000;
app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
  console.log(`📚 Documentation at http://localhost:${port}/api/docs`);
});
