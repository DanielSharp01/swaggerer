import express from "express";
import { useSwaggerer } from "swaggerer";

const app = express();

app.use(
  "/api/docs",
  useSwaggerer({
    openapi: "3.1.0",
    info: {
      title: "My API Documentation",
      description: "A simple API for managing users and posts",
      version: "1.0.0",
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Development server",
      },
    ],
    paths: {
      "/api/users": {
        get: {
          summary: "Get all users",
          operationId: "getUsers",
          tags: ["Users"],
          responses: {
            "200": {
              description: "Array of user objects",
              content: {
                "application/json": {
                  schema: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: { type: "integer" },
                        name: { type: "string" },
                        email: { type: "string", format: "email" },
                      },
                      required: ["id", "name", "email"],
                    },
                  },
                },
              },
            },
          },
        },
        post: {
          summary: "Create a new user",
          operationId: "createUser",
          tags: ["Users"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    name: { type: "string" },
                    email: { type: "string", format: "email" },
                  },
                  required: ["name", "email"],
                },
              },
            },
          },
          responses: {
            "201": {
              description: "Created user object",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      id: { type: "integer" },
                      name: { type: "string" },
                      email: { type: "string", format: "email" },
                      created: { type: "string", format: "date-time" },
                    },
                    required: ["id", "name", "email", "created"],
                  },
                },
              },
            },
          },
        },
      },
      "/api/posts": {
        get: {
          summary: "Get all posts",
          operationId: "getPosts",
          tags: ["Posts"],
          responses: {
            "200": {
              description: "Array of post objects",
              content: {
                "application/json": {
                  schema: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: { type: "integer" },
                        title: { type: "string" },
                        content: { type: "string" },
                      },
                      required: ["id", "title", "content"],
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  }),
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
