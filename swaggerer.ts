export default {
  openapi: "3.0.0",
  info: {
    title: "time-management-server",
    description: "Backend documentation for time-management-server",
    version: "1.0.0",
  },
  servers: [
    {
      url: "http://localhost:4000",
      description: "API Host",
    },
  ],
  tags: [],
  components: {
    securitySchemes: {
      default: {
        type: "apiKey",
        in: "cookie",
        name: "accessToken",
      },
    },
    schemas: {},
  },
  paths: {
    "/api/auth/aac": {
      post: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {},
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [],
        tags: ["auth"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $schema: "https://json-schema.org/draft/2020-12/schema",
                type: "object",
                properties: {
                  code: {
                    type: "string",
                  },
                },
                required: ["code"],
                additionalProperties: false,
              },
            },
          },
        },
        security: [],
      },
    },
    "/api/auth/mint": {
      post: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {},
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [],
        tags: ["auth"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $schema: "https://json-schema.org/draft/2020-12/schema",
                type: "object",
                properties: {
                  email: {
                    type: "string",
                  },
                },
                required: ["email"],
                additionalProperties: false,
              },
            },
          },
        },
        security: [],
      },
    },
    "/api/auth/refresh": {
      post: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {},
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "header",
            name: "Cookie",
            required: true,
            schema: {
              type: "string",
            },
            description:
              "This is an aggregate of all of the cookies defined on the endpoint and is here for documentation purposes only. You can't actually use it from here.",
            example: "accessToken={value}; refreshToken={value}",
          },
        ],
        tags: ["auth"],
        security: [],
      },
    },
    "/api/auth/logout": {
      post: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {},
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "header",
            name: "Cookie",
            required: false,
            schema: {
              type: "string",
            },
            description:
              "This is an aggregate of all of the cookies defined on the endpoint and is here for documentation purposes only. You can't actually use it from here.",
            example: "refreshToken={value}",
          },
        ],
        tags: ["auth"],
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/auth/ws-token": {
      post: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    token: {
                      type: "string",
                    },
                  },
                  required: ["token"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [],
        tags: ["auth"],
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/auth/me": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    user: {
                      type: "object",
                      properties: {
                        id: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        twwId: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        email: {
                          type: "string",
                        },
                        fullName: {
                          type: "string",
                        },
                        site: {
                          anyOf: [
                            {
                              type: "string",
                            },
                            {
                              type: "null",
                            },
                          ],
                        },
                        orgUnit: {
                          type: "string",
                        },
                        clientId: {
                          anyOf: [
                            {
                              type: "integer",
                              minimum: -9007199254740991,
                              maximum: 9007199254740991,
                            },
                            {
                              type: "null",
                            },
                          ],
                        },
                        managerId: {
                          anyOf: [
                            {
                              type: "integer",
                              minimum: -9007199254740991,
                              maximum: 9007199254740991,
                            },
                            {
                              type: "null",
                            },
                          ],
                        },
                        active: {
                          type: "boolean",
                        },
                        selectedTeamId: {
                          anyOf: [
                            {
                              type: "integer",
                              minimum: -9007199254740991,
                              maximum: 9007199254740991,
                            },
                            {
                              type: "null",
                            },
                          ],
                        },
                        createdAt: {
                          type: "string",
                          format: "date-time",
                          description: "ISO-8601 timestamp",
                        },
                        updatedAt: {
                          type: "string",
                          format: "date-time",
                          description: "ISO-8601 timestamp",
                        },
                        manager: {
                          anyOf: [
                            {
                              type: "integer",
                              minimum: -9007199254740991,
                              maximum: 9007199254740991,
                            },
                            {
                              type: "null",
                            },
                          ],
                        },
                      },
                      required: [
                        "id",
                        "twwId",
                        "email",
                        "fullName",
                        "site",
                        "orgUnit",
                        "clientId",
                        "managerId",
                        "active",
                        "selectedTeamId",
                        "createdAt",
                        "updatedAt",
                        "manager",
                      ],
                      additionalProperties: false,
                    },
                    selectedTeam: {
                      anyOf: [
                        {
                          type: "object",
                          properties: {
                            id: {
                              type: "integer",
                              minimum: -9007199254740991,
                              maximum: 9007199254740991,
                            },
                            name: {
                              type: "string",
                            },
                            project: {
                              type: "object",
                              properties: {
                                id: {
                                  type: "integer",
                                  minimum: -9007199254740991,
                                  maximum: 9007199254740991,
                                },
                                name: {
                                  type: "string",
                                },
                              },
                              required: ["id", "name"],
                              additionalProperties: false,
                            },
                          },
                          required: ["id", "name", "project"],
                          additionalProperties: false,
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    teams: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          team: {
                            type: "object",
                            properties: {
                              id: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              name: {
                                type: "string",
                              },
                              project: {
                                type: "object",
                                properties: {
                                  id: {
                                    type: "integer",
                                    minimum: -9007199254740991,
                                    maximum: 9007199254740991,
                                  },
                                  name: {
                                    type: "string",
                                  },
                                },
                                required: ["id", "name"],
                                additionalProperties: false,
                              },
                            },
                            required: ["id", "name", "project"],
                            additionalProperties: false,
                          },
                          role: {
                            type: "string",
                            enum: ["agent", "time-manager"],
                          },
                        },
                        required: ["team", "role"],
                        additionalProperties: false,
                      },
                    },
                    aac: {
                      type: "object",
                      properties: {
                        profilePicture: {
                          anyOf: [
                            {
                              type: "string",
                            },
                            {
                              type: "null",
                            },
                          ],
                        },
                        permissions: {
                          type: "array",
                          items: {
                            type: "string",
                          },
                        },
                      },
                      required: ["profilePicture", "permissions"],
                      additionalProperties: false,
                    },
                    iat: {
                      type: "number",
                    },
                    exp: {
                      type: "number",
                    },
                    iss: {
                      type: "string",
                    },
                  },
                  required: [
                    "user",
                    "selectedTeam",
                    "teams",
                    "aac",
                    "iat",
                    "exp",
                    "iss",
                  ],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [],
        tags: ["auth"],
        security: [
          {
            default: [],
          },
        ],
      },
      patch: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {},
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [],
        tags: ["auth"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $schema: "https://json-schema.org/draft/2020-12/schema",
                type: "object",
                properties: {
                  selectedTeamId: {
                    type: "integer",
                    minimum: -9007199254740991,
                    maximum: 9007199254740991,
                  },
                },
                additionalProperties: false,
              },
            },
          },
        },
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/activity-types": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    items: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          id: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          name: {
                            type: "string",
                          },
                          isMandatory: {
                            type: "boolean",
                          },
                        },
                        required: ["id", "name", "isMandatory"],
                        additionalProperties: false,
                      },
                    },
                    metadata: {
                      type: "object",
                      properties: {
                        totalCount: {
                          type: "number",
                        },
                        page: {
                          type: "number",
                        },
                        pageSize: {
                          type: "number",
                        },
                        totalPages: {
                          type: "number",
                        },
                      },
                      required: ["totalCount"],
                      additionalProperties: false,
                    },
                  },
                  required: ["items", "metadata"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "query",
            name: "id",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "name",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "isMandatory",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "sorts",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "page",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              default: 1,
              type: "number",
              minimum: 1,
            },
          },
          {
            in: "query",
            name: "pageSize",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "number",
              minimum: 1,
            },
          },
        ],
        summary: "List all activity types",
        tags: ["activity-types"],
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/time-tracking/intervals": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    intervals: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          teamId: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          startTime: {
                            type: "string",
                            format: "date-time",
                            description: "ISO-8601 timestamp",
                          },
                          endTime: {
                            type: "string",
                            format: "date-time",
                            description: "ISO-8601 timestamp",
                          },
                          totalBreakCount: {
                            anyOf: [
                              {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                          totalLunchCount: {
                            anyOf: [
                              {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                        },
                        required: [
                          "teamId",
                          "startTime",
                          "endTime",
                          "totalBreakCount",
                          "totalLunchCount",
                        ],
                        additionalProperties: false,
                      },
                    },
                  },
                  required: ["intervals"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "query",
            name: "teamId",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              minimum: -9007199254740991,
              maximum: 9007199254740991,
            },
          },
          {
            in: "query",
            name: "from",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
              format: "date-time",
              description: "ISO-8601 timestamp",
            },
            description: "ISO-8601 timestamp",
          },
          {
            in: "query",
            name: "to",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
              format: "date-time",
              description: "ISO-8601 timestamp",
            },
            description: "ISO-8601 timestamp",
          },
        ],
        summary:
          "Get the calculated interval for teams based on the team timezone. Undefined slots are prefilled with null break and lunch. The caller does not need to fill in the gaps.",
        tags: ["time-tracking"],
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/time-tracking/activities": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    activities: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          id: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          user: {
                            type: "object",
                            properties: {
                              id: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              fullName: {
                                type: "string",
                              },
                              email: {
                                type: "string",
                              },
                            },
                            required: ["id", "fullName", "email"],
                            additionalProperties: false,
                          },
                          approvedByUser: {
                            anyOf: [
                              {
                                type: "object",
                                properties: {
                                  id: {
                                    type: "integer",
                                    minimum: -9007199254740991,
                                    maximum: 9007199254740991,
                                  },
                                  fullName: {
                                    type: "string",
                                  },
                                  email: {
                                    type: "string",
                                  },
                                },
                                required: ["id", "fullName", "email"],
                                additionalProperties: false,
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                          atWork: {
                            type: "object",
                            properties: {
                              previousTimeSpent: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              startTime: {
                                anyOf: [
                                  {
                                    type: "integer",
                                    minimum: -9007199254740991,
                                    maximum: 9007199254740991,
                                  },
                                  {
                                    type: "null",
                                  },
                                ],
                              },
                            },
                            required: ["previousTimeSpent", "startTime"],
                            additionalProperties: false,
                          },
                          team: {
                            anyOf: [
                              {
                                type: "object",
                                properties: {
                                  id: {
                                    type: "integer",
                                    minimum: -9007199254740991,
                                    maximum: 9007199254740991,
                                  },
                                  name: {
                                    type: "string",
                                  },
                                },
                                required: ["id", "name"],
                                additionalProperties: false,
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                          activityType: {
                            type: "object",
                            properties: {
                              id: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              name: {
                                type: "string",
                              },
                            },
                            required: ["id", "name"],
                            additionalProperties: false,
                          },
                          status: {
                            type: "string",
                            enum: [
                              "queued",
                              "in-progress",
                              "requested",
                              "approved",
                              "rejected",
                              "finished",
                            ],
                          },
                          startedAt: {
                            anyOf: [
                              {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                          stoppedAt: {
                            anyOf: [
                              {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                          approvedAt: {
                            anyOf: [
                              {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                          requestedAt: {
                            anyOf: [
                              {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                          requestedDuration: {
                            anyOf: [
                              {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                        },
                        required: [
                          "id",
                          "user",
                          "approvedByUser",
                          "atWork",
                          "team",
                          "activityType",
                          "status",
                          "startedAt",
                          "stoppedAt",
                          "approvedAt",
                          "requestedAt",
                          "requestedDuration",
                        ],
                        additionalProperties: false,
                      },
                    },
                    requestedActivities: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          id: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          user: {
                            type: "object",
                            properties: {
                              id: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              fullName: {
                                type: "string",
                              },
                              email: {
                                type: "string",
                              },
                            },
                            required: ["id", "fullName", "email"],
                            additionalProperties: false,
                          },
                          approvedByUser: {
                            anyOf: [
                              {
                                type: "object",
                                properties: {
                                  id: {
                                    type: "integer",
                                    minimum: -9007199254740991,
                                    maximum: 9007199254740991,
                                  },
                                  fullName: {
                                    type: "string",
                                  },
                                  email: {
                                    type: "string",
                                  },
                                },
                                required: ["id", "fullName", "email"],
                                additionalProperties: false,
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                          atWork: {
                            type: "object",
                            properties: {
                              previousTimeSpent: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              startTime: {
                                anyOf: [
                                  {
                                    type: "integer",
                                    minimum: -9007199254740991,
                                    maximum: 9007199254740991,
                                  },
                                  {
                                    type: "null",
                                  },
                                ],
                              },
                            },
                            required: ["previousTimeSpent", "startTime"],
                            additionalProperties: false,
                          },
                          team: {
                            anyOf: [
                              {
                                type: "object",
                                properties: {
                                  id: {
                                    type: "integer",
                                    minimum: -9007199254740991,
                                    maximum: 9007199254740991,
                                  },
                                  name: {
                                    type: "string",
                                  },
                                },
                                required: ["id", "name"],
                                additionalProperties: false,
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                          activityType: {
                            type: "object",
                            properties: {
                              id: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              name: {
                                type: "string",
                              },
                            },
                            required: ["id", "name"],
                            additionalProperties: false,
                          },
                          status: {
                            type: "string",
                            enum: [
                              "queued",
                              "in-progress",
                              "requested",
                              "approved",
                              "rejected",
                              "finished",
                            ],
                          },
                          startedAt: {
                            anyOf: [
                              {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                          stoppedAt: {
                            anyOf: [
                              {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                          approvedAt: {
                            anyOf: [
                              {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                          requestedAt: {
                            anyOf: [
                              {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                          requestedDuration: {
                            anyOf: [
                              {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                        },
                        required: [
                          "id",
                          "user",
                          "approvedByUser",
                          "atWork",
                          "team",
                          "activityType",
                          "status",
                          "startedAt",
                          "stoppedAt",
                          "approvedAt",
                          "requestedAt",
                          "requestedDuration",
                        ],
                        additionalProperties: false,
                      },
                    },
                  },
                  required: ["activities", "requestedActivities"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "query",
            name: "teamId",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              minimum: -9007199254740991,
              maximum: 9007199254740991,
            },
          },
        ],
        summary: "List all tracked activities - used for dashboard",
        tags: ["time-tracking"],
        security: [
          {
            default: [],
          },
        ],
      },
      post: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {},
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [],
        summary: "Requests to start a new activity",
        description:
          "If the activity type in the team has manual break approval the state will be set to `requested` otherwise `in-progress`.",
        tags: ["time-tracking"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $schema: "https://json-schema.org/draft/2020-12/schema",
                type: "object",
                properties: {
                  typeId: {
                    type: "integer",
                    minimum: -9007199254740991,
                    maximum: 9007199254740991,
                  },
                  teamId: {
                    type: "integer",
                    minimum: -9007199254740991,
                    maximum: 9007199254740991,
                    description:
                      "In the case of time managers it can be any team they are on",
                  },
                  requestedDuration: {
                    anyOf: [
                      {
                        type: "integer",
                        minimum: -9007199254740991,
                        maximum: 9007199254740991,
                      },
                      {
                        type: "null",
                      },
                    ],
                  },
                  newSession: {
                    description:
                      "Resets the current timers and starts a new at work, only usable with at work activity, oherwise ignored",
                    type: "boolean",
                  },
                },
                required: ["typeId", "teamId"],
                additionalProperties: false,
              },
            },
          },
        },
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/time-tracking/activities/{id}": {
      put: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {},
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              minimum: -9007199254740991,
              maximum: 9007199254740991,
            },
          },
        ],
        summary: "Sets the state of an activity",
        description:
          "- `rejected` and `approved` can come from time managers in the team of the requestor for `requested` activities.\n- `in-progress` can be set by the requestor when the activity is `approved` effectively starting the activity, the same restrictions apply as to POST with no break approval.\n- `finished` can be set by the requestor when the activity is either `requested`, `approved`, `rejected`, `in-progress`.\n-  in the case of `requested` / `approved` it means some form of cancellation, in the case of `rejected` it means acknowledging the rejection if that will ever be used",
        tags: ["time-tracking"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $schema: "https://json-schema.org/draft/2020-12/schema",
                type: "object",
                properties: {
                  status: {
                    type: "string",
                    enum: [
                      "rejected",
                      "finished",
                      "approved",
                      "in-progress",
                      "queued",
                    ],
                  },
                },
                required: ["status"],
                additionalProperties: false,
              },
            },
          },
        },
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/time-tracking/activities/reset": {
      post: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {},
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [],
        summary:
          "Finish all activities within the current work session (other than at work)",
        tags: ["time-tracking"],
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/time-tracking/timers": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    timers: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          id: {
                            type: "number",
                          },
                          name: {
                            type: "string",
                          },
                          teamId: {
                            type: "number",
                          },
                          status: {
                            type: "string",
                            enum: [
                              "queued",
                              "in-progress",
                              "requested",
                              "approved",
                              "rejected",
                              "finished",
                            ],
                          },
                          previousTimeSpent: {
                            type: "number",
                          },
                          availableSlots: {
                            anyOf: [
                              {
                                type: "number",
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                          manualApproval: {
                            type: "boolean",
                          },
                          hasDuration: {
                            type: "boolean",
                          },
                          mainActivity: {
                            type: "boolean",
                          },
                          currentActivity: {
                            anyOf: [
                              {
                                type: "object",
                                properties: {
                                  id: {
                                    type: "number",
                                  },
                                  startedAt: {
                                    anyOf: [
                                      {
                                        type: "number",
                                      },
                                      {
                                        type: "null",
                                      },
                                    ],
                                  },
                                  requestedAt: {
                                    anyOf: [
                                      {
                                        type: "number",
                                      },
                                      {
                                        type: "null",
                                      },
                                    ],
                                  },
                                  approvedAt: {
                                    anyOf: [
                                      {
                                        type: "number",
                                      },
                                      {
                                        type: "null",
                                      },
                                    ],
                                  },
                                },
                                required: [
                                  "id",
                                  "startedAt",
                                  "requestedAt",
                                  "approvedAt",
                                ],
                                additionalProperties: false,
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                        },
                        required: [
                          "id",
                          "name",
                          "teamId",
                          "status",
                          "previousTimeSpent",
                          "availableSlots",
                          "manualApproval",
                          "hasDuration",
                          "mainActivity",
                          "currentActivity",
                        ],
                        additionalProperties: false,
                      },
                    },
                  },
                  required: ["timers"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "query",
            name: "teamId",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              minimum: -9007199254740991,
              maximum: 9007199254740991,
            },
          },
        ],
        summary: "List all time tracking timers for a team",
        tags: ["time-tracking"],
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/org-units": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    items: {
                      type: "array",
                      items: {
                        type: "string",
                      },
                    },
                    metadata: {
                      type: "object",
                      properties: {
                        totalCount: {
                          type: "number",
                        },
                        page: {
                          type: "number",
                        },
                        pageSize: {
                          type: "number",
                        },
                        totalPages: {
                          type: "number",
                        },
                      },
                      required: ["totalCount"],
                      additionalProperties: false,
                    },
                  },
                  required: ["items", "metadata"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "query",
            name: "type",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "sorts",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "page",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              default: 1,
              type: "number",
              minimum: 1,
            },
          },
          {
            in: "query",
            name: "pageSize",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "number",
              minimum: 1,
            },
          },
        ],
        summary: "List of organizational units",
        tags: ["org-units"],
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/clients": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    items: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          id: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          name: {
                            type: "string",
                          },
                        },
                        required: ["id", "name"],
                        additionalProperties: false,
                      },
                    },
                    metadata: {
                      type: "object",
                      properties: {
                        totalCount: {
                          type: "number",
                        },
                        page: {
                          type: "number",
                        },
                        pageSize: {
                          type: "number",
                        },
                        totalPages: {
                          type: "number",
                        },
                      },
                      required: ["totalCount"],
                      additionalProperties: false,
                    },
                  },
                  required: ["items", "metadata"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "query",
            name: "id",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "name",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "sorts",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "page",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              default: 1,
              type: "number",
              minimum: 1,
            },
          },
          {
            in: "query",
            name: "pageSize",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "number",
              minimum: 1,
            },
          },
        ],
        summary: "List all clients",
        tags: ["clients"],
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/users": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    items: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          id: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          twwId: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          email: {
                            type: "string",
                          },
                          fullName: {
                            type: "string",
                          },
                          orgUnit: {
                            type: "string",
                          },
                          managerId: {
                            anyOf: [
                              {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                          active: {
                            type: "boolean",
                          },
                          manager: {
                            anyOf: [
                              {
                                type: "object",
                                properties: {
                                  id: {
                                    type: "integer",
                                    minimum: -9007199254740991,
                                    maximum: 9007199254740991,
                                  },
                                  twwId: {
                                    type: "integer",
                                    minimum: -9007199254740991,
                                    maximum: 9007199254740991,
                                  },
                                  email: {
                                    type: "string",
                                  },
                                  fullName: {
                                    type: "string",
                                  },
                                },
                                required: ["id", "twwId", "email", "fullName"],
                                additionalProperties: false,
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                          onProject: {
                            type: "array",
                            items: {
                              type: "object",
                              properties: {
                                userId: {
                                  type: "integer",
                                  minimum: -9007199254740991,
                                  maximum: 9007199254740991,
                                },
                                projectId: {
                                  type: "integer",
                                  minimum: -9007199254740991,
                                  maximum: 9007199254740991,
                                },
                                user: {
                                  type: "object",
                                  properties: {
                                    id: {
                                      type: "integer",
                                      minimum: -9007199254740991,
                                      maximum: 9007199254740991,
                                    },
                                    twwId: {
                                      type: "integer",
                                      minimum: -9007199254740991,
                                      maximum: 9007199254740991,
                                    },
                                    email: {
                                      type: "string",
                                    },
                                    fullName: {
                                      type: "string",
                                    },
                                    orgUnit: {
                                      type: "string",
                                    },
                                    managerId: {
                                      anyOf: [
                                        {
                                          type: "integer",
                                          minimum: -9007199254740991,
                                          maximum: 9007199254740991,
                                        },
                                        {
                                          type: "null",
                                        },
                                      ],
                                    },
                                    active: {
                                      type: "boolean",
                                    },
                                    manager: {
                                      anyOf: [
                                        {
                                          type: "object",
                                          properties: {
                                            id: {
                                              type: "integer",
                                              minimum: -9007199254740991,
                                              maximum: 9007199254740991,
                                            },
                                            twwId: {
                                              type: "integer",
                                              minimum: -9007199254740991,
                                              maximum: 9007199254740991,
                                            },
                                            email: {
                                              type: "string",
                                            },
                                            fullName: {
                                              type: "string",
                                            },
                                          },
                                          required: [
                                            "id",
                                            "twwId",
                                            "email",
                                            "fullName",
                                          ],
                                          additionalProperties: false,
                                        },
                                        {
                                          type: "null",
                                        },
                                      ],
                                    },
                                    onTeam: {
                                      type: "array",
                                      items: {
                                        type: "object",
                                        properties: {
                                          userId: {
                                            type: "integer",
                                            minimum: -9007199254740991,
                                            maximum: 9007199254740991,
                                          },
                                          teamId: {
                                            type: "integer",
                                            minimum: -9007199254740991,
                                            maximum: 9007199254740991,
                                          },
                                          role: {
                                            type: "string",
                                            enum: ["agent", "time-manager"],
                                          },
                                          team: {
                                            type: "object",
                                            properties: {
                                              id: {
                                                type: "integer",
                                                minimum: -9007199254740991,
                                                maximum: 9007199254740991,
                                              },
                                              createdById: {
                                                type: "integer",
                                                minimum: -9007199254740991,
                                                maximum: 9007199254740991,
                                              },
                                              editedById: {
                                                anyOf: [
                                                  {
                                                    type: "integer",
                                                    minimum: -9007199254740991,
                                                    maximum: 9007199254740991,
                                                  },
                                                  {
                                                    type: "null",
                                                  },
                                                ],
                                              },
                                              projectId: {
                                                type: "integer",
                                                minimum: -9007199254740991,
                                                maximum: 9007199254740991,
                                              },
                                              lastCompletedStep: {
                                                type: "integer",
                                                minimum: -9007199254740991,
                                                maximum: 9007199254740991,
                                              },
                                              name: {
                                                type: "string",
                                              },
                                              hasBreakApproval: {
                                                type: "boolean",
                                              },
                                              hasQueue: {
                                                type: "boolean",
                                              },
                                              timezone: {
                                                type: "string",
                                              },
                                              createdAt: {
                                                type: "string",
                                                format: "date-time",
                                                description:
                                                  "ISO-8601 timestamp",
                                              },
                                              updatedAt: {
                                                type: "string",
                                                format: "date-time",
                                                description:
                                                  "ISO-8601 timestamp",
                                              },
                                              deletedAt: {
                                                anyOf: [
                                                  {
                                                    type: "string",
                                                    format: "date-time",
                                                    description:
                                                      "ISO-8601 timestamp",
                                                  },
                                                  {
                                                    type: "null",
                                                  },
                                                ],
                                              },
                                            },
                                            required: [
                                              "id",
                                              "createdById",
                                              "editedById",
                                              "projectId",
                                              "lastCompletedStep",
                                              "name",
                                              "hasBreakApproval",
                                              "hasQueue",
                                              "timezone",
                                              "createdAt",
                                              "updatedAt",
                                              "deletedAt",
                                            ],
                                            additionalProperties: false,
                                          },
                                          user: {
                                            type: "object",
                                            properties: {
                                              id: {
                                                type: "integer",
                                                minimum: -9007199254740991,
                                                maximum: 9007199254740991,
                                              },
                                              twwId: {
                                                type: "integer",
                                                minimum: -9007199254740991,
                                                maximum: 9007199254740991,
                                              },
                                              email: {
                                                type: "string",
                                              },
                                              fullName: {
                                                type: "string",
                                              },
                                              orgUnit: {
                                                type: "string",
                                              },
                                              managerId: {
                                                anyOf: [
                                                  {
                                                    type: "integer",
                                                    minimum: -9007199254740991,
                                                    maximum: 9007199254740991,
                                                  },
                                                  {
                                                    type: "null",
                                                  },
                                                ],
                                              },
                                              active: {
                                                type: "boolean",
                                              },
                                              manager: {
                                                anyOf: [
                                                  {
                                                    type: "object",
                                                    properties: {
                                                      id: {
                                                        type: "integer",
                                                        minimum:
                                                          -9007199254740991,
                                                        maximum: 9007199254740991,
                                                      },
                                                      twwId: {
                                                        type: "integer",
                                                        minimum:
                                                          -9007199254740991,
                                                        maximum: 9007199254740991,
                                                      },
                                                      email: {
                                                        type: "string",
                                                      },
                                                      fullName: {
                                                        type: "string",
                                                      },
                                                    },
                                                    required: [
                                                      "id",
                                                      "twwId",
                                                      "email",
                                                      "fullName",
                                                    ],
                                                    additionalProperties: false,
                                                  },
                                                  {
                                                    type: "null",
                                                  },
                                                ],
                                              },
                                            },
                                            required: [
                                              "id",
                                              "twwId",
                                              "email",
                                              "fullName",
                                              "orgUnit",
                                              "managerId",
                                              "active",
                                            ],
                                            additionalProperties: false,
                                          },
                                        },
                                        required: [
                                          "userId",
                                          "teamId",
                                          "role",
                                          "team",
                                        ],
                                        additionalProperties: false,
                                      },
                                    },
                                  },
                                  required: [
                                    "id",
                                    "twwId",
                                    "email",
                                    "fullName",
                                    "orgUnit",
                                    "managerId",
                                    "active",
                                  ],
                                  additionalProperties: false,
                                },
                                project: {
                                  type: "object",
                                  properties: {
                                    id: {
                                      type: "integer",
                                      minimum: -9007199254740991,
                                      maximum: 9007199254740991,
                                    },
                                    name: {
                                      type: "string",
                                    },
                                    createdById: {
                                      type: "integer",
                                      minimum: -9007199254740991,
                                      maximum: 9007199254740991,
                                    },
                                    editedById: {
                                      anyOf: [
                                        {
                                          type: "integer",
                                          minimum: -9007199254740991,
                                          maximum: 9007199254740991,
                                        },
                                        {
                                          type: "null",
                                        },
                                      ],
                                    },
                                    clientId: {
                                      anyOf: [
                                        {
                                          type: "integer",
                                          minimum: -9007199254740991,
                                          maximum: 9007199254740991,
                                        },
                                        {
                                          type: "null",
                                        },
                                      ],
                                    },
                                    lastCompletedStep: {
                                      type: "integer",
                                      minimum: -9007199254740991,
                                      maximum: 9007199254740991,
                                    },
                                    createdAt: {
                                      type: "string",
                                      format: "date-time",
                                      description: "ISO-8601 timestamp",
                                    },
                                    updatedAt: {
                                      type: "string",
                                      format: "date-time",
                                      description: "ISO-8601 timestamp",
                                    },
                                    deletedAt: {
                                      anyOf: [
                                        {
                                          type: "string",
                                          format: "date-time",
                                          description: "ISO-8601 timestamp",
                                        },
                                        {
                                          type: "null",
                                        },
                                      ],
                                    },
                                  },
                                  required: [
                                    "id",
                                    "name",
                                    "createdById",
                                    "editedById",
                                    "clientId",
                                    "lastCompletedStep",
                                    "createdAt",
                                    "updatedAt",
                                    "deletedAt",
                                  ],
                                  additionalProperties: false,
                                },
                              },
                              required: ["userId", "projectId", "project"],
                              additionalProperties: false,
                            },
                          },
                          onTeam: {
                            type: "array",
                            items: {
                              type: "object",
                              properties: {
                                userId: {
                                  type: "integer",
                                  minimum: -9007199254740991,
                                  maximum: 9007199254740991,
                                },
                                teamId: {
                                  type: "integer",
                                  minimum: -9007199254740991,
                                  maximum: 9007199254740991,
                                },
                                team: {
                                  type: "object",
                                  properties: {
                                    id: {
                                      type: "integer",
                                      minimum: -9007199254740991,
                                      maximum: 9007199254740991,
                                    },
                                    createdById: {
                                      type: "integer",
                                      minimum: -9007199254740991,
                                      maximum: 9007199254740991,
                                    },
                                    editedById: {
                                      anyOf: [
                                        {
                                          type: "integer",
                                          minimum: -9007199254740991,
                                          maximum: 9007199254740991,
                                        },
                                        {
                                          type: "null",
                                        },
                                      ],
                                    },
                                    projectId: {
                                      type: "integer",
                                      minimum: -9007199254740991,
                                      maximum: 9007199254740991,
                                    },
                                    lastCompletedStep: {
                                      type: "integer",
                                      minimum: -9007199254740991,
                                      maximum: 9007199254740991,
                                    },
                                    name: {
                                      type: "string",
                                    },
                                    hasBreakApproval: {
                                      type: "boolean",
                                    },
                                    hasQueue: {
                                      type: "boolean",
                                    },
                                    timezone: {
                                      type: "string",
                                    },
                                    createdAt: {
                                      type: "string",
                                      format: "date-time",
                                      description: "ISO-8601 timestamp",
                                    },
                                    updatedAt: {
                                      type: "string",
                                      format: "date-time",
                                      description: "ISO-8601 timestamp",
                                    },
                                    deletedAt: {
                                      anyOf: [
                                        {
                                          type: "string",
                                          format: "date-time",
                                          description: "ISO-8601 timestamp",
                                        },
                                        {
                                          type: "null",
                                        },
                                      ],
                                    },
                                  },
                                  required: [
                                    "id",
                                    "createdById",
                                    "editedById",
                                    "projectId",
                                    "lastCompletedStep",
                                    "name",
                                    "hasBreakApproval",
                                    "hasQueue",
                                    "timezone",
                                    "createdAt",
                                    "updatedAt",
                                    "deletedAt",
                                  ],
                                  additionalProperties: false,
                                },
                                user: {
                                  type: "object",
                                  properties: {
                                    id: {
                                      type: "integer",
                                      minimum: -9007199254740991,
                                      maximum: 9007199254740991,
                                    },
                                    twwId: {
                                      type: "integer",
                                      minimum: -9007199254740991,
                                      maximum: 9007199254740991,
                                    },
                                    email: {
                                      type: "string",
                                    },
                                    fullName: {
                                      type: "string",
                                    },
                                    orgUnit: {
                                      type: "string",
                                    },
                                    managerId: {
                                      anyOf: [
                                        {
                                          type: "integer",
                                          minimum: -9007199254740991,
                                          maximum: 9007199254740991,
                                        },
                                        {
                                          type: "null",
                                        },
                                      ],
                                    },
                                    active: {
                                      type: "boolean",
                                    },
                                    manager: {
                                      anyOf: [
                                        {
                                          type: "object",
                                          properties: {
                                            id: {
                                              type: "integer",
                                              minimum: -9007199254740991,
                                              maximum: 9007199254740991,
                                            },
                                            twwId: {
                                              type: "integer",
                                              minimum: -9007199254740991,
                                              maximum: 9007199254740991,
                                            },
                                            email: {
                                              type: "string",
                                            },
                                            fullName: {
                                              type: "string",
                                            },
                                          },
                                          required: [
                                            "id",
                                            "twwId",
                                            "email",
                                            "fullName",
                                          ],
                                          additionalProperties: false,
                                        },
                                        {
                                          type: "null",
                                        },
                                      ],
                                    },
                                  },
                                  required: [
                                    "id",
                                    "twwId",
                                    "email",
                                    "fullName",
                                    "orgUnit",
                                    "managerId",
                                    "active",
                                  ],
                                  additionalProperties: false,
                                },
                              },
                              required: ["userId", "teamId", "team"],
                              additionalProperties: false,
                            },
                          },
                        },
                        required: [
                          "id",
                          "twwId",
                          "email",
                          "fullName",
                          "orgUnit",
                          "managerId",
                          "active",
                        ],
                        additionalProperties: false,
                      },
                    },
                    metadata: {
                      type: "object",
                      properties: {
                        totalCount: {
                          type: "number",
                        },
                        page: {
                          type: "number",
                        },
                        pageSize: {
                          type: "number",
                        },
                        totalPages: {
                          type: "number",
                        },
                      },
                      required: ["totalCount"],
                      additionalProperties: false,
                    },
                  },
                  required: ["items", "metadata"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "query",
            name: "id",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "twwId",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "email",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "fullName",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "orgUnit",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "managerId",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "active",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "search",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "manager.id",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "manager.twwId",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "manager.email",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "manager.fullName",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "manager.orgUnit",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "manager.managerId",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "manager.active",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "sorts",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "page",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              default: 1,
              type: "number",
              minimum: 1,
            },
          },
          {
            in: "query",
            name: "pageSize",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "number",
              minimum: 1,
            },
          },
        ],
        summary: "List all users",
        tags: ["users"],
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/projects": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    items: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          id: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          name: {
                            type: "string",
                          },
                          clientId: {
                            anyOf: [
                              {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                          lastCompletedStep: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          updatedAt: {
                            type: "string",
                            format: "date-time",
                            description: "ISO-8601 timestamp",
                          },
                          editedBy: {
                            type: "object",
                            properties: {
                              id: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              twwId: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              email: {
                                type: "string",
                              },
                              fullName: {
                                type: "string",
                              },
                            },
                            required: ["id", "twwId", "email", "fullName"],
                            additionalProperties: false,
                          },
                          teamCount: {
                            type: "number",
                          },
                          memberCount: {
                            type: "number",
                          },
                          state: {
                            type: "string",
                            enum: ["draft", "complete"],
                          },
                        },
                        required: [
                          "id",
                          "name",
                          "clientId",
                          "lastCompletedStep",
                          "updatedAt",
                          "editedBy",
                          "teamCount",
                          "memberCount",
                          "state",
                        ],
                        additionalProperties: false,
                      },
                    },
                    metadata: {
                      type: "object",
                      properties: {
                        totalCount: {
                          type: "number",
                        },
                        page: {
                          type: "number",
                        },
                        pageSize: {
                          type: "number",
                        },
                        totalPages: {
                          type: "number",
                        },
                      },
                      required: ["totalCount"],
                      additionalProperties: false,
                    },
                  },
                  required: ["items", "metadata"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "query",
            name: "name",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "search",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "state",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "sorts",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "page",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              default: 1,
              type: "number",
              minimum: 1,
            },
          },
          {
            in: "query",
            name: "pageSize",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "number",
              minimum: 1,
            },
          },
        ],
        summary: "List of projects",
        tags: ["projects"],
        security: [
          {
            default: [],
          },
        ],
      },
      post: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    id: {
                      type: "integer",
                      minimum: -9007199254740991,
                      maximum: 9007199254740991,
                    },
                    name: {
                      type: "string",
                    },
                    clientId: {
                      anyOf: [
                        {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    lastCompletedStep: {
                      type: "integer",
                      minimum: -9007199254740991,
                      maximum: 9007199254740991,
                    },
                    updatedAt: {
                      type: "string",
                      format: "date-time",
                      description: "ISO-8601 timestamp",
                    },
                    editedBy: {
                      type: "object",
                      properties: {
                        id: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        twwId: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        email: {
                          type: "string",
                        },
                        fullName: {
                          type: "string",
                        },
                      },
                      required: ["id", "twwId", "email", "fullName"],
                      additionalProperties: false,
                    },
                    teamCount: {
                      type: "number",
                    },
                    memberCount: {
                      type: "number",
                    },
                    state: {
                      type: "string",
                      enum: ["draft", "complete"],
                    },
                  },
                  required: [
                    "id",
                    "name",
                    "clientId",
                    "lastCompletedStep",
                    "updatedAt",
                    "editedBy",
                    "teamCount",
                    "memberCount",
                    "state",
                  ],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [],
        summary: "Create a project",
        tags: ["projects"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $schema: "https://json-schema.org/draft/2020-12/schema",
                type: "object",
                properties: {
                  name: {
                    type: "string",
                  },
                  clientId: {
                    anyOf: [
                      {
                        type: "integer",
                        minimum: -9007199254740991,
                        maximum: 9007199254740991,
                      },
                      {
                        type: "null",
                      },
                    ],
                  },
                },
                required: ["name", "clientId"],
                additionalProperties: false,
              },
            },
          },
        },
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/projects/{id}": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    id: {
                      type: "integer",
                      minimum: -9007199254740991,
                      maximum: 9007199254740991,
                    },
                    name: {
                      type: "string",
                    },
                    clientId: {
                      anyOf: [
                        {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    lastCompletedStep: {
                      type: "integer",
                      minimum: -9007199254740991,
                      maximum: 9007199254740991,
                    },
                    updatedAt: {
                      type: "string",
                      format: "date-time",
                      description: "ISO-8601 timestamp",
                    },
                    editedBy: {
                      type: "object",
                      properties: {
                        id: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        twwId: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        email: {
                          type: "string",
                        },
                        fullName: {
                          type: "string",
                        },
                      },
                      required: ["id", "twwId", "email", "fullName"],
                      additionalProperties: false,
                    },
                    teamCount: {
                      type: "number",
                    },
                    memberCount: {
                      type: "number",
                    },
                    state: {
                      type: "string",
                      enum: ["draft", "complete"],
                    },
                  },
                  required: [
                    "id",
                    "name",
                    "clientId",
                    "lastCompletedStep",
                    "updatedAt",
                    "editedBy",
                    "teamCount",
                    "memberCount",
                    "state",
                  ],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
        ],
        summary: "Get a project",
        tags: ["projects"],
        security: [
          {
            default: [],
          },
        ],
      },
      patch: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    id: {
                      type: "integer",
                      minimum: -9007199254740991,
                      maximum: 9007199254740991,
                    },
                    name: {
                      type: "string",
                    },
                    clientId: {
                      anyOf: [
                        {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    lastCompletedStep: {
                      type: "integer",
                      minimum: -9007199254740991,
                      maximum: 9007199254740991,
                    },
                    updatedAt: {
                      type: "string",
                      format: "date-time",
                      description: "ISO-8601 timestamp",
                    },
                    editedBy: {
                      type: "object",
                      properties: {
                        id: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        twwId: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        email: {
                          type: "string",
                        },
                        fullName: {
                          type: "string",
                        },
                      },
                      required: ["id", "twwId", "email", "fullName"],
                      additionalProperties: false,
                    },
                    teamCount: {
                      type: "number",
                    },
                    memberCount: {
                      type: "number",
                    },
                    state: {
                      type: "string",
                      enum: ["draft", "complete"],
                    },
                  },
                  required: [
                    "id",
                    "name",
                    "clientId",
                    "lastCompletedStep",
                    "updatedAt",
                    "editedBy",
                    "teamCount",
                    "memberCount",
                    "state",
                  ],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
        ],
        summary: "Update a project",
        tags: ["projects"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $schema: "https://json-schema.org/draft/2020-12/schema",
                type: "object",
                properties: {
                  name: {
                    type: "string",
                  },
                  clientId: {
                    anyOf: [
                      {
                        type: "integer",
                        minimum: -9007199254740991,
                        maximum: 9007199254740991,
                      },
                      {
                        type: "null",
                      },
                    ],
                  },
                  lastCompletedStep: {
                    type: "integer",
                    exclusiveMinimum: 0,
                    maximum: 9007199254740991,
                  },
                },
                additionalProperties: false,
              },
            },
          },
        },
        security: [
          {
            default: [],
          },
        ],
      },
      delete: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    id: {
                      type: "integer",
                      minimum: -9007199254740991,
                      maximum: 9007199254740991,
                    },
                    name: {
                      type: "string",
                    },
                    clientId: {
                      anyOf: [
                        {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    lastCompletedStep: {
                      type: "integer",
                      minimum: -9007199254740991,
                      maximum: 9007199254740991,
                    },
                    updatedAt: {
                      type: "string",
                      format: "date-time",
                      description: "ISO-8601 timestamp",
                    },
                    editedBy: {
                      type: "object",
                      properties: {
                        id: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        twwId: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        email: {
                          type: "string",
                        },
                        fullName: {
                          type: "string",
                        },
                      },
                      required: ["id", "twwId", "email", "fullName"],
                      additionalProperties: false,
                    },
                    teamCount: {
                      type: "number",
                    },
                    memberCount: {
                      type: "number",
                    },
                    state: {
                      type: "string",
                      enum: ["draft", "complete"],
                    },
                  },
                  required: [
                    "id",
                    "name",
                    "clientId",
                    "lastCompletedStep",
                    "updatedAt",
                    "editedBy",
                    "teamCount",
                    "memberCount",
                    "state",
                  ],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
        ],
        summary: "Delete a project",
        tags: ["projects"],
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/teams": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      id: {
                        type: "integer",
                        exclusiveMinimum: 0,
                        maximum: 9007199254740991,
                      },
                      name: {
                        type: "string",
                      },
                      projectId: {
                        type: "integer",
                        exclusiveMinimum: 0,
                        maximum: 9007199254740991,
                      },
                      lastCompletedStep: {
                        type: "integer",
                        minimum: -9007199254740991,
                        maximum: 9007199254740991,
                      },
                      hasBreakApproval: {
                        type: "boolean",
                      },
                      hasQueue: {
                        type: "boolean",
                      },
                      timezone: {
                        type: "string",
                      },
                      createdAt: {
                        type: "string",
                        format: "date-time",
                        description: "ISO-8601 timestamp",
                      },
                      updatedAt: {
                        type: "string",
                        format: "date-time",
                        description: "ISO-8601 timestamp",
                      },
                      createdBy: {
                        type: "object",
                        properties: {
                          id: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          twwId: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          email: {
                            type: "string",
                          },
                          fullName: {
                            type: "string",
                          },
                        },
                        required: ["id", "twwId", "email", "fullName"],
                        additionalProperties: false,
                      },
                      editedBy: {
                        anyOf: [
                          {
                            type: "object",
                            properties: {
                              id: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              twwId: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              email: {
                                type: "string",
                              },
                              fullName: {
                                type: "string",
                              },
                            },
                            required: ["id", "twwId", "email", "fullName"],
                            additionalProperties: false,
                          },
                          {
                            type: "null",
                          },
                        ],
                      },
                      state: {
                        type: "string",
                        enum: ["draft", "complete"],
                      },
                    },
                    required: [
                      "id",
                      "name",
                      "projectId",
                      "lastCompletedStep",
                      "hasBreakApproval",
                      "hasQueue",
                      "timezone",
                      "createdAt",
                      "updatedAt",
                      "createdBy",
                      "editedBy",
                    ],
                    additionalProperties: false,
                  },
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "query",
            name: "projectIds",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              minItems: 1,
              type: "array",
              items: {
                type: "integer",
                exclusiveMinimum: 0,
                maximum: 9007199254740991,
              },
            },
          },
        ],
        summary: "List of teams based on one or multiple project id's",
        tags: ["teams"],
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/team-members": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      id: {
                        type: "integer",
                        exclusiveMinimum: 0,
                        maximum: 9007199254740991,
                      },
                      name: {
                        type: "string",
                      },
                      projectId: {
                        type: "integer",
                        exclusiveMinimum: 0,
                        maximum: 9007199254740991,
                      },
                      lastCompletedStep: {
                        type: "integer",
                        minimum: -9007199254740991,
                        maximum: 9007199254740991,
                      },
                      hasBreakApproval: {
                        type: "boolean",
                      },
                      hasQueue: {
                        type: "boolean",
                      },
                      timezone: {
                        type: "string",
                      },
                      createdAt: {
                        type: "string",
                        format: "date-time",
                        description: "ISO-8601 timestamp",
                      },
                      updatedAt: {
                        type: "string",
                        format: "date-time",
                        description: "ISO-8601 timestamp",
                      },
                      createdBy: {
                        type: "object",
                        properties: {
                          id: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          twwId: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          email: {
                            type: "string",
                          },
                          fullName: {
                            type: "string",
                          },
                        },
                        required: ["id", "twwId", "email", "fullName"],
                        additionalProperties: false,
                      },
                      editedBy: {
                        anyOf: [
                          {
                            type: "object",
                            properties: {
                              id: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              twwId: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              email: {
                                type: "string",
                              },
                              fullName: {
                                type: "string",
                              },
                            },
                            required: ["id", "twwId", "email", "fullName"],
                            additionalProperties: false,
                          },
                          {
                            type: "null",
                          },
                        ],
                      },
                      state: {
                        type: "string",
                        enum: ["draft", "complete"],
                      },
                    },
                    required: [
                      "id",
                      "name",
                      "projectId",
                      "lastCompletedStep",
                      "hasBreakApproval",
                      "hasQueue",
                      "timezone",
                      "createdAt",
                      "updatedAt",
                      "createdBy",
                      "editedBy",
                    ],
                    additionalProperties: false,
                  },
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "query",
            name: "teamIds",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              minItems: 1,
              type: "array",
              items: {
                type: "integer",
                exclusiveMinimum: 0,
                maximum: 9007199254740991,
              },
            },
          },
        ],
        summary: "List team members by team IDs",
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/filter-presets": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    items: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          id: {
                            type: "number",
                          },
                          name: {
                            type: "string",
                          },
                          type: {
                            type: "string",
                            enum: ["historical", "dashboard"],
                          },
                          userId: {
                            type: "number",
                          },
                          value: {
                            default: {},
                            type: "object",
                            properties: {
                              projectIds: {
                                type: "array",
                                items: {
                                  type: "number",
                                },
                              },
                              activityTypeIds: {
                                type: "array",
                                items: {
                                  type: "number",
                                },
                              },
                              teamIds: {
                                type: "array",
                                items: {
                                  type: "number",
                                },
                              },
                              startTime: {
                                type: "string",
                                format: "date-time",
                                description: "ISO-8601 timestamp",
                              },
                              endTime: {
                                type: "string",
                                format: "date-time",
                                description: "ISO-8601 timestamp",
                              },
                              agentId: {
                                type: "number",
                              },
                              agentIds: {
                                type: "array",
                                items: {
                                  type: "number",
                                },
                              },
                            },
                            additionalProperties: false,
                          },
                          createdAt: {
                            type: "string",
                            format: "date-time",
                            description: "ISO-8601 timestamp",
                          },
                          updatedAt: {
                            type: "string",
                            format: "date-time",
                            description: "ISO-8601 timestamp",
                          },
                          deletedAt: {
                            anyOf: [
                              {
                                type: "string",
                                format: "date-time",
                                description: "ISO-8601 timestamp",
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                        },
                        required: [
                          "id",
                          "name",
                          "type",
                          "userId",
                          "value",
                          "createdAt",
                          "updatedAt",
                          "deletedAt",
                        ],
                        additionalProperties: false,
                      },
                    },
                    metadata: {
                      type: "object",
                      properties: {
                        totalCount: {
                          type: "number",
                        },
                        page: {
                          type: "number",
                        },
                        pageSize: {
                          type: "number",
                        },
                        totalPages: {
                          type: "number",
                        },
                      },
                      required: ["totalCount"],
                      additionalProperties: false,
                    },
                  },
                  required: ["items", "metadata"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "query",
            name: "type",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "sorts",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "page",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              default: 1,
              type: "number",
              minimum: 1,
            },
          },
          {
            in: "query",
            name: "pageSize",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "number",
              minimum: 1,
            },
          },
        ],
        summary: "List dashboard/historical filter presets",
        tags: ["filter-presets"],
        security: [
          {
            default: [],
          },
        ],
      },
      post: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    id: {
                      type: "number",
                    },
                    name: {
                      type: "string",
                    },
                    type: {
                      type: "string",
                      enum: ["historical", "dashboard"],
                    },
                    userId: {
                      type: "number",
                    },
                    value: {
                      default: {},
                      type: "object",
                      properties: {
                        projectIds: {
                          type: "array",
                          items: {
                            type: "number",
                          },
                        },
                        activityTypeIds: {
                          type: "array",
                          items: {
                            type: "number",
                          },
                        },
                        teamIds: {
                          type: "array",
                          items: {
                            type: "number",
                          },
                        },
                        startTime: {
                          type: "string",
                          format: "date-time",
                          description: "ISO-8601 timestamp",
                        },
                        endTime: {
                          type: "string",
                          format: "date-time",
                          description: "ISO-8601 timestamp",
                        },
                        agentId: {
                          type: "number",
                        },
                        agentIds: {
                          type: "array",
                          items: {
                            type: "number",
                          },
                        },
                      },
                      additionalProperties: false,
                    },
                    createdAt: {
                      type: "string",
                      format: "date-time",
                      description: "ISO-8601 timestamp",
                    },
                    updatedAt: {
                      type: "string",
                      format: "date-time",
                      description: "ISO-8601 timestamp",
                    },
                    deletedAt: {
                      anyOf: [
                        {
                          type: "string",
                          format: "date-time",
                          description: "ISO-8601 timestamp",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                  },
                  required: [
                    "id",
                    "name",
                    "type",
                    "userId",
                    "value",
                    "createdAt",
                    "updatedAt",
                    "deletedAt",
                  ],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [],
        summary: "Create new dashboard/historical filter preset",
        tags: ["filter-presets"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $schema: "https://json-schema.org/draft/2020-12/schema",
                type: "object",
                properties: {
                  name: {
                    type: "string",
                  },
                  type: {
                    type: "string",
                    enum: ["historical", "dashboard"],
                  },
                  value: {
                    type: "object",
                    properties: {
                      projectIds: {
                        type: "array",
                        items: {
                          type: "number",
                        },
                      },
                      activityTypeIds: {
                        type: "array",
                        items: {
                          type: "number",
                        },
                      },
                      teamIds: {
                        type: "array",
                        items: {
                          type: "number",
                        },
                      },
                      startTime: {
                        type: "string",
                        format: "date-time",
                        description: "ISO-8601 timestamp",
                      },
                      endTime: {
                        type: "string",
                        format: "date-time",
                        description: "ISO-8601 timestamp",
                      },
                      agentId: {
                        type: "number",
                      },
                      agentIds: {
                        type: "array",
                        items: {
                          type: "number",
                        },
                      },
                    },
                    additionalProperties: false,
                  },
                },
                required: ["name", "type"],
                additionalProperties: false,
              },
            },
          },
        },
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/filter-presets/{id}": {
      delete: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    id: {
                      type: "number",
                    },
                    name: {
                      type: "string",
                    },
                    type: {
                      type: "string",
                      enum: ["historical", "dashboard"],
                    },
                    userId: {
                      type: "number",
                    },
                    value: {
                      default: {},
                      type: "object",
                      properties: {
                        projectIds: {
                          type: "array",
                          items: {
                            type: "number",
                          },
                        },
                        activityTypeIds: {
                          type: "array",
                          items: {
                            type: "number",
                          },
                        },
                        teamIds: {
                          type: "array",
                          items: {
                            type: "number",
                          },
                        },
                        startTime: {
                          type: "string",
                          format: "date-time",
                          description: "ISO-8601 timestamp",
                        },
                        endTime: {
                          type: "string",
                          format: "date-time",
                          description: "ISO-8601 timestamp",
                        },
                        agentId: {
                          type: "number",
                        },
                        agentIds: {
                          type: "array",
                          items: {
                            type: "number",
                          },
                        },
                      },
                      additionalProperties: false,
                    },
                    createdAt: {
                      type: "string",
                      format: "date-time",
                      description: "ISO-8601 timestamp",
                    },
                    updatedAt: {
                      type: "string",
                      format: "date-time",
                      description: "ISO-8601 timestamp",
                    },
                    deletedAt: {
                      anyOf: [
                        {
                          type: "string",
                          format: "date-time",
                          description: "ISO-8601 timestamp",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                  },
                  required: [
                    "id",
                    "name",
                    "type",
                    "userId",
                    "value",
                    "createdAt",
                    "updatedAt",
                    "deletedAt",
                  ],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
        ],
        summary: "Delete dashboard/historical filter presets",
        tags: ["filter-presets"],
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/historical/activity-tracking": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    items: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          id: {
                            type: "number",
                          },
                          user: {
                            type: "object",
                            properties: {
                              id: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              fullName: {
                                type: "string",
                              },
                            },
                            required: ["id", "fullName"],
                            additionalProperties: false,
                          },
                          activityType: {
                            type: "object",
                            properties: {
                              id: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              name: {
                                type: "string",
                              },
                              isMandatory: {
                                type: "boolean",
                              },
                            },
                            required: ["id", "name", "isMandatory"],
                            additionalProperties: false,
                          },
                          approvedById: {
                            anyOf: [
                              {
                                type: "number",
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                          workSessionId: {
                            anyOf: [
                              {
                                type: "number",
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                          status: {
                            type: "string",
                            enum: [
                              "finished",
                              "rejected",
                              "approved",
                              "in-progress",
                              "requested",
                              "queued",
                            ],
                          },
                          startTime: {
                            anyOf: [
                              {
                                type: "string",
                                format: "date-time",
                                description: "ISO-8601 timestamp",
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                          endTime: {
                            anyOf: [
                              {
                                type: "string",
                                format: "date-time",
                                description: "ISO-8601 timestamp",
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                          requestedDuration: {
                            anyOf: [
                              {
                                type: "number",
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                          approvedAt: {
                            anyOf: [
                              {
                                type: "string",
                                format: "date-time",
                                description: "ISO-8601 timestamp",
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                          requestedAt: {
                            anyOf: [
                              {
                                type: "string",
                                format: "date-time",
                                description: "ISO-8601 timestamp",
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                          updatedAt: {
                            anyOf: [
                              {
                                type: "string",
                                format: "date-time",
                                description: "ISO-8601 timestamp",
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                          createdAt: {
                            anyOf: [
                              {
                                type: "string",
                                format: "date-time",
                                description: "ISO-8601 timestamp",
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                          lastModifiedByUser: {
                            anyOf: [
                              {
                                type: "object",
                                properties: {
                                  id: {
                                    type: "integer",
                                    minimum: -9007199254740991,
                                    maximum: 9007199254740991,
                                  },
                                  fullName: {
                                    type: "string",
                                  },
                                },
                                required: ["id", "fullName"],
                                additionalProperties: false,
                              },
                              {
                                type: "null",
                              },
                            ],
                          },
                          comment: {
                            type: "string",
                          },
                        },
                        required: [
                          "id",
                          "activityType",
                          "approvedById",
                          "workSessionId",
                          "status",
                          "startTime",
                          "endTime",
                          "requestedDuration",
                          "approvedAt",
                          "requestedAt",
                          "updatedAt",
                          "createdAt",
                          "comment",
                        ],
                        additionalProperties: false,
                      },
                    },
                    metadata: {
                      type: "object",
                      properties: {
                        totalCount: {
                          type: "number",
                        },
                        page: {
                          type: "number",
                        },
                        pageSize: {
                          type: "number",
                        },
                        totalPages: {
                          type: "number",
                        },
                      },
                      required: ["totalCount"],
                      additionalProperties: false,
                    },
                  },
                  required: ["items", "metadata"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "query",
            name: "userId",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "teamId",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "startTime",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "endTime",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "createdAt",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "updatedAt",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "sorts",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "page",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              default: 1,
              type: "number",
              minimum: 1,
            },
          },
          {
            in: "query",
            name: "pageSize",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "number",
              minimum: 1,
            },
          },
        ],
        summary: "List all historical activity tracking by given period",
        tags: ["historical-activity-tracking"],
        security: [
          {
            default: [],
          },
        ],
      },
      post: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    id: {
                      type: "number",
                    },
                    user: {
                      type: "object",
                      properties: {
                        id: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        fullName: {
                          type: "string",
                        },
                      },
                      required: ["id", "fullName"],
                      additionalProperties: false,
                    },
                    activityType: {
                      type: "object",
                      properties: {
                        id: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        name: {
                          type: "string",
                        },
                        isMandatory: {
                          type: "boolean",
                        },
                      },
                      required: ["id", "name", "isMandatory"],
                      additionalProperties: false,
                    },
                    approvedById: {
                      anyOf: [
                        {
                          type: "number",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    workSessionId: {
                      anyOf: [
                        {
                          type: "number",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    status: {
                      type: "string",
                      enum: [
                        "finished",
                        "rejected",
                        "approved",
                        "in-progress",
                        "requested",
                        "queued",
                      ],
                    },
                    startTime: {
                      anyOf: [
                        {
                          type: "string",
                          format: "date-time",
                          description: "ISO-8601 timestamp",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    endTime: {
                      anyOf: [
                        {
                          type: "string",
                          format: "date-time",
                          description: "ISO-8601 timestamp",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    requestedDuration: {
                      anyOf: [
                        {
                          type: "number",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    approvedAt: {
                      anyOf: [
                        {
                          type: "string",
                          format: "date-time",
                          description: "ISO-8601 timestamp",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    requestedAt: {
                      anyOf: [
                        {
                          type: "string",
                          format: "date-time",
                          description: "ISO-8601 timestamp",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    updatedAt: {
                      anyOf: [
                        {
                          type: "string",
                          format: "date-time",
                          description: "ISO-8601 timestamp",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    createdAt: {
                      anyOf: [
                        {
                          type: "string",
                          format: "date-time",
                          description: "ISO-8601 timestamp",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    lastModifiedByUser: {
                      anyOf: [
                        {
                          type: "object",
                          properties: {
                            id: {
                              type: "integer",
                              minimum: -9007199254740991,
                              maximum: 9007199254740991,
                            },
                            fullName: {
                              type: "string",
                            },
                          },
                          required: ["id", "fullName"],
                          additionalProperties: false,
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    comment: {
                      type: "string",
                    },
                  },
                  required: [
                    "id",
                    "activityType",
                    "approvedById",
                    "workSessionId",
                    "status",
                    "startTime",
                    "endTime",
                    "requestedDuration",
                    "approvedAt",
                    "requestedAt",
                    "updatedAt",
                    "createdAt",
                    "comment",
                  ],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [],
        summary: "Create historical activity tracking",
        tags: ["historical-activity-tracking"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $schema: "https://json-schema.org/draft/2020-12/schema",
                type: "object",
                properties: {
                  userId: {
                    type: "integer",
                    minimum: -9007199254740991,
                    maximum: 9007199254740991,
                  },
                  teamId: {
                    type: "integer",
                    minimum: -9007199254740991,
                    maximum: 9007199254740991,
                  },
                  activityTypeId: {
                    type: "integer",
                    minimum: -9007199254740991,
                    maximum: 9007199254740991,
                  },
                  comment: {
                    anyOf: [
                      {
                        type: "string",
                      },
                      {
                        type: "null",
                      },
                    ],
                  },
                  startTime: {
                    type: "integer",
                    minimum: 1,
                    maximum: 9007199254740991,
                    description:
                      "startTime needs to be positive UNIX timestamp in milliseconds",
                  },
                  endTime: {
                    type: "integer",
                    minimum: 1,
                    maximum: 9007199254740991,
                    description:
                      "endTime needs to be positive UNIX timestamp in milliseconds",
                  },
                },
                required: [
                  "userId",
                  "teamId",
                  "activityTypeId",
                  "comment",
                  "startTime",
                  "endTime",
                ],
                additionalProperties: false,
              },
            },
          },
        },
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/historical/activity-tracking/{id}": {
      put: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    id: {
                      type: "number",
                    },
                    user: {
                      type: "object",
                      properties: {
                        id: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        fullName: {
                          type: "string",
                        },
                      },
                      required: ["id", "fullName"],
                      additionalProperties: false,
                    },
                    activityType: {
                      type: "object",
                      properties: {
                        id: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        name: {
                          type: "string",
                        },
                        isMandatory: {
                          type: "boolean",
                        },
                      },
                      required: ["id", "name", "isMandatory"],
                      additionalProperties: false,
                    },
                    approvedById: {
                      anyOf: [
                        {
                          type: "number",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    workSessionId: {
                      anyOf: [
                        {
                          type: "number",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    status: {
                      type: "string",
                      enum: [
                        "finished",
                        "rejected",
                        "approved",
                        "in-progress",
                        "requested",
                        "queued",
                      ],
                    },
                    startTime: {
                      anyOf: [
                        {
                          type: "string",
                          format: "date-time",
                          description: "ISO-8601 timestamp",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    endTime: {
                      anyOf: [
                        {
                          type: "string",
                          format: "date-time",
                          description: "ISO-8601 timestamp",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    requestedDuration: {
                      anyOf: [
                        {
                          type: "number",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    approvedAt: {
                      anyOf: [
                        {
                          type: "string",
                          format: "date-time",
                          description: "ISO-8601 timestamp",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    requestedAt: {
                      anyOf: [
                        {
                          type: "string",
                          format: "date-time",
                          description: "ISO-8601 timestamp",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    updatedAt: {
                      anyOf: [
                        {
                          type: "string",
                          format: "date-time",
                          description: "ISO-8601 timestamp",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    createdAt: {
                      anyOf: [
                        {
                          type: "string",
                          format: "date-time",
                          description: "ISO-8601 timestamp",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    lastModifiedByUser: {
                      anyOf: [
                        {
                          type: "object",
                          properties: {
                            id: {
                              type: "integer",
                              minimum: -9007199254740991,
                              maximum: 9007199254740991,
                            },
                            fullName: {
                              type: "string",
                            },
                          },
                          required: ["id", "fullName"],
                          additionalProperties: false,
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    comment: {
                      type: "string",
                    },
                  },
                  required: [
                    "id",
                    "activityType",
                    "approvedById",
                    "workSessionId",
                    "status",
                    "startTime",
                    "endTime",
                    "requestedDuration",
                    "approvedAt",
                    "requestedAt",
                    "updatedAt",
                    "createdAt",
                    "comment",
                  ],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
        ],
        summary: "Update historical activity tracking",
        tags: ["historical-activity-tracking"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $schema: "https://json-schema.org/draft/2020-12/schema",
                type: "object",
                properties: {
                  activityTypeId: {
                    type: "integer",
                    minimum: -9007199254740991,
                    maximum: 9007199254740991,
                  },
                  startTime: {
                    type: "integer",
                    minimum: -9007199254740991,
                    maximum: 9007199254740991,
                  },
                  endTime: {
                    type: "integer",
                    minimum: -9007199254740991,
                    maximum: 9007199254740991,
                  },
                  requestedDuration: {
                    anyOf: [
                      {
                        type: "number",
                      },
                      {
                        type: "null",
                      },
                    ],
                  },
                  comment: {
                    type: "string",
                  },
                },
                additionalProperties: false,
              },
            },
          },
        },
        security: [
          {
            default: [],
          },
        ],
      },
      delete: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    id: {
                      type: "number",
                    },
                    user: {
                      type: "object",
                      properties: {
                        id: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        fullName: {
                          type: "string",
                        },
                      },
                      required: ["id", "fullName"],
                      additionalProperties: false,
                    },
                    activityType: {
                      type: "object",
                      properties: {
                        id: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        name: {
                          type: "string",
                        },
                        isMandatory: {
                          type: "boolean",
                        },
                      },
                      required: ["id", "name", "isMandatory"],
                      additionalProperties: false,
                    },
                    approvedById: {
                      anyOf: [
                        {
                          type: "number",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    workSessionId: {
                      anyOf: [
                        {
                          type: "number",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    status: {
                      type: "string",
                      enum: [
                        "finished",
                        "rejected",
                        "approved",
                        "in-progress",
                        "requested",
                        "queued",
                      ],
                    },
                    startTime: {
                      anyOf: [
                        {
                          type: "string",
                          format: "date-time",
                          description: "ISO-8601 timestamp",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    endTime: {
                      anyOf: [
                        {
                          type: "string",
                          format: "date-time",
                          description: "ISO-8601 timestamp",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    requestedDuration: {
                      anyOf: [
                        {
                          type: "number",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    approvedAt: {
                      anyOf: [
                        {
                          type: "string",
                          format: "date-time",
                          description: "ISO-8601 timestamp",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    requestedAt: {
                      anyOf: [
                        {
                          type: "string",
                          format: "date-time",
                          description: "ISO-8601 timestamp",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    updatedAt: {
                      anyOf: [
                        {
                          type: "string",
                          format: "date-time",
                          description: "ISO-8601 timestamp",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    createdAt: {
                      anyOf: [
                        {
                          type: "string",
                          format: "date-time",
                          description: "ISO-8601 timestamp",
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    lastModifiedByUser: {
                      anyOf: [
                        {
                          type: "object",
                          properties: {
                            id: {
                              type: "integer",
                              minimum: -9007199254740991,
                              maximum: 9007199254740991,
                            },
                            fullName: {
                              type: "string",
                            },
                          },
                          required: ["id", "fullName"],
                          additionalProperties: false,
                        },
                        {
                          type: "null",
                        },
                      ],
                    },
                    comment: {
                      type: "string",
                    },
                  },
                  required: [
                    "id",
                    "activityType",
                    "approvedById",
                    "workSessionId",
                    "status",
                    "startTime",
                    "endTime",
                    "requestedDuration",
                    "approvedAt",
                    "requestedAt",
                    "updatedAt",
                    "createdAt",
                    "comment",
                  ],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
        ],
        summary: "Delete historical activity tracking",
        tags: ["historical-activity-tracking"],
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/project/{projectId}/teams": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    items: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          id: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          name: {
                            type: "string",
                          },
                          lastCompletedStep: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          hasBreakApproval: {
                            type: "boolean",
                          },
                          hasQueue: {
                            type: "boolean",
                          },
                          timezone: {
                            type: "string",
                          },
                          updatedAt: {
                            type: "string",
                            format: "date-time",
                            description: "ISO-8601 timestamp",
                          },
                          createdAt: {
                            type: "string",
                            format: "date-time",
                            description: "ISO-8601 timestamp",
                          },
                          createdBy: {
                            type: "object",
                            properties: {
                              id: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              twwId: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              email: {
                                type: "string",
                              },
                              fullName: {
                                type: "string",
                              },
                            },
                            required: ["id", "twwId", "email", "fullName"],
                            additionalProperties: false,
                          },
                          editedBy: {
                            type: "object",
                            properties: {
                              id: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              twwId: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              email: {
                                type: "string",
                              },
                              fullName: {
                                type: "string",
                              },
                            },
                            required: ["id", "twwId", "email", "fullName"],
                            additionalProperties: false,
                          },
                          memberCount: {
                            type: "number",
                          },
                          state: {
                            type: "string",
                            enum: ["draft", "complete"],
                          },
                        },
                        required: [
                          "id",
                          "name",
                          "lastCompletedStep",
                          "hasBreakApproval",
                          "hasQueue",
                          "timezone",
                          "updatedAt",
                          "createdAt",
                          "createdBy",
                          "editedBy",
                          "memberCount",
                          "state",
                        ],
                        additionalProperties: false,
                      },
                    },
                    metadata: {
                      type: "object",
                      properties: {
                        totalCount: {
                          type: "number",
                        },
                        page: {
                          type: "number",
                        },
                        pageSize: {
                          type: "number",
                        },
                        totalPages: {
                          type: "number",
                        },
                      },
                      required: ["totalCount"],
                      additionalProperties: false,
                    },
                  },
                  required: ["items", "metadata"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "path",
            name: "projectId",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
          {
            in: "query",
            name: "id",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "name",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "search",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "state",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "sorts",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "page",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              default: 1,
              type: "number",
              minimum: 1,
            },
          },
          {
            in: "query",
            name: "pageSize",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "number",
              minimum: 1,
            },
          },
        ],
        tags: ["teams"],
        summary: "List of teams for a specific project",
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/projects/{projectId}/teams": {
      post: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    id: {
                      type: "integer",
                      minimum: -9007199254740991,
                      maximum: 9007199254740991,
                    },
                    name: {
                      type: "string",
                    },
                    lastCompletedStep: {
                      type: "integer",
                      minimum: -9007199254740991,
                      maximum: 9007199254740991,
                    },
                    hasBreakApproval: {
                      type: "boolean",
                    },
                    hasQueue: {
                      type: "boolean",
                    },
                    timezone: {
                      type: "string",
                    },
                    updatedAt: {
                      type: "string",
                      format: "date-time",
                      description: "ISO-8601 timestamp",
                    },
                    createdAt: {
                      type: "string",
                      format: "date-time",
                      description: "ISO-8601 timestamp",
                    },
                    createdBy: {
                      type: "object",
                      properties: {
                        id: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        twwId: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        email: {
                          type: "string",
                        },
                        fullName: {
                          type: "string",
                        },
                      },
                      required: ["id", "twwId", "email", "fullName"],
                      additionalProperties: false,
                    },
                    editedBy: {
                      type: "object",
                      properties: {
                        id: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        twwId: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        email: {
                          type: "string",
                        },
                        fullName: {
                          type: "string",
                        },
                      },
                      required: ["id", "twwId", "email", "fullName"],
                      additionalProperties: false,
                    },
                    memberCount: {
                      type: "number",
                    },
                    state: {
                      type: "string",
                      enum: ["draft", "complete"],
                    },
                  },
                  required: [
                    "id",
                    "name",
                    "lastCompletedStep",
                    "hasBreakApproval",
                    "hasQueue",
                    "timezone",
                    "updatedAt",
                    "createdAt",
                    "createdBy",
                    "editedBy",
                    "memberCount",
                    "state",
                  ],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "path",
            name: "projectId",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
        ],
        tags: ["teams"],
        summary: "Create a team for a specific project",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $schema: "https://json-schema.org/draft/2020-12/schema",
                type: "object",
                properties: {
                  name: {
                    type: "string",
                  },
                  timezone: {
                    type: "string",
                  },
                  hasBreakApproval: {
                    type: "boolean",
                  },
                  hasQueue: {
                    type: "boolean",
                  },
                },
                required: ["name", "timezone", "hasBreakApproval", "hasQueue"],
                additionalProperties: false,
              },
            },
          },
        },
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/projects/{projectId}/teams/{id}": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    id: {
                      type: "integer",
                      minimum: -9007199254740991,
                      maximum: 9007199254740991,
                    },
                    name: {
                      type: "string",
                    },
                    lastCompletedStep: {
                      type: "integer",
                      minimum: -9007199254740991,
                      maximum: 9007199254740991,
                    },
                    hasBreakApproval: {
                      type: "boolean",
                    },
                    hasQueue: {
                      type: "boolean",
                    },
                    timezone: {
                      type: "string",
                    },
                    updatedAt: {
                      type: "string",
                      format: "date-time",
                      description: "ISO-8601 timestamp",
                    },
                    createdAt: {
                      type: "string",
                      format: "date-time",
                      description: "ISO-8601 timestamp",
                    },
                    createdBy: {
                      type: "object",
                      properties: {
                        id: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        twwId: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        email: {
                          type: "string",
                        },
                        fullName: {
                          type: "string",
                        },
                      },
                      required: ["id", "twwId", "email", "fullName"],
                      additionalProperties: false,
                    },
                    editedBy: {
                      type: "object",
                      properties: {
                        id: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        twwId: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        email: {
                          type: "string",
                        },
                        fullName: {
                          type: "string",
                        },
                      },
                      required: ["id", "twwId", "email", "fullName"],
                      additionalProperties: false,
                    },
                    memberCount: {
                      type: "number",
                    },
                    state: {
                      type: "string",
                      enum: ["draft", "complete"],
                    },
                  },
                  required: [
                    "id",
                    "name",
                    "lastCompletedStep",
                    "hasBreakApproval",
                    "hasQueue",
                    "timezone",
                    "updatedAt",
                    "createdAt",
                    "createdBy",
                    "editedBy",
                    "memberCount",
                    "state",
                  ],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "path",
            name: "projectId",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
          {
            in: "path",
            name: "id",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
        ],
        tags: ["teams"],
        summary: "Get a team of a specific project",
        security: [
          {
            default: [],
          },
        ],
      },
      patch: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    id: {
                      type: "integer",
                      minimum: -9007199254740991,
                      maximum: 9007199254740991,
                    },
                    name: {
                      type: "string",
                    },
                    lastCompletedStep: {
                      type: "integer",
                      minimum: -9007199254740991,
                      maximum: 9007199254740991,
                    },
                    hasBreakApproval: {
                      type: "boolean",
                    },
                    hasQueue: {
                      type: "boolean",
                    },
                    timezone: {
                      type: "string",
                    },
                    updatedAt: {
                      type: "string",
                      format: "date-time",
                      description: "ISO-8601 timestamp",
                    },
                    createdAt: {
                      type: "string",
                      format: "date-time",
                      description: "ISO-8601 timestamp",
                    },
                    createdBy: {
                      type: "object",
                      properties: {
                        id: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        twwId: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        email: {
                          type: "string",
                        },
                        fullName: {
                          type: "string",
                        },
                      },
                      required: ["id", "twwId", "email", "fullName"],
                      additionalProperties: false,
                    },
                    editedBy: {
                      type: "object",
                      properties: {
                        id: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        twwId: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        email: {
                          type: "string",
                        },
                        fullName: {
                          type: "string",
                        },
                      },
                      required: ["id", "twwId", "email", "fullName"],
                      additionalProperties: false,
                    },
                    memberCount: {
                      type: "number",
                    },
                    state: {
                      type: "string",
                      enum: ["draft", "complete"],
                    },
                  },
                  required: [
                    "id",
                    "name",
                    "lastCompletedStep",
                    "hasBreakApproval",
                    "hasQueue",
                    "timezone",
                    "updatedAt",
                    "createdAt",
                    "createdBy",
                    "editedBy",
                    "memberCount",
                    "state",
                  ],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "path",
            name: "projectId",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
          {
            in: "path",
            name: "id",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
        ],
        tags: ["teams"],
        summary: "Update a team of a specific project",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $schema: "https://json-schema.org/draft/2020-12/schema",
                type: "object",
                properties: {
                  name: {
                    type: "string",
                  },
                  timezone: {
                    type: "string",
                  },
                  hasBreakApproval: {
                    type: "boolean",
                  },
                  hasQueue: {
                    type: "boolean",
                  },
                  lastCompletedStep: {
                    type: "integer",
                    exclusiveMinimum: 0,
                    maximum: 9007199254740991,
                  },
                },
                additionalProperties: false,
              },
            },
          },
        },
        security: [
          {
            default: [],
          },
        ],
      },
      delete: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    id: {
                      type: "integer",
                      minimum: -9007199254740991,
                      maximum: 9007199254740991,
                    },
                    name: {
                      type: "string",
                    },
                    lastCompletedStep: {
                      type: "integer",
                      minimum: -9007199254740991,
                      maximum: 9007199254740991,
                    },
                    hasBreakApproval: {
                      type: "boolean",
                    },
                    hasQueue: {
                      type: "boolean",
                    },
                    timezone: {
                      type: "string",
                    },
                    updatedAt: {
                      type: "string",
                      format: "date-time",
                      description: "ISO-8601 timestamp",
                    },
                    createdAt: {
                      type: "string",
                      format: "date-time",
                      description: "ISO-8601 timestamp",
                    },
                    createdBy: {
                      type: "object",
                      properties: {
                        id: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        twwId: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        email: {
                          type: "string",
                        },
                        fullName: {
                          type: "string",
                        },
                      },
                      required: ["id", "twwId", "email", "fullName"],
                      additionalProperties: false,
                    },
                    editedBy: {
                      type: "object",
                      properties: {
                        id: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        twwId: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        email: {
                          type: "string",
                        },
                        fullName: {
                          type: "string",
                        },
                      },
                      required: ["id", "twwId", "email", "fullName"],
                      additionalProperties: false,
                    },
                    memberCount: {
                      type: "number",
                    },
                    state: {
                      type: "string",
                      enum: ["draft", "complete"],
                    },
                  },
                  required: [
                    "id",
                    "name",
                    "lastCompletedStep",
                    "hasBreakApproval",
                    "hasQueue",
                    "timezone",
                    "updatedAt",
                    "createdAt",
                    "createdBy",
                    "editedBy",
                    "memberCount",
                    "state",
                  ],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "path",
            name: "projectId",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
          {
            in: "path",
            name: "projectId",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
          {
            in: "path",
            name: "id",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
        ],
        tags: ["teams"],
        summary: "Delete a team of a specific project",
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/projects/{projectId}/teams/{teamId}/members": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    items: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          userId: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          teamId: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          role: {
                            type: "string",
                            enum: ["agent", "time-manager"],
                          },
                          team: {
                            type: "object",
                            properties: {
                              id: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              createdById: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              editedById: {
                                anyOf: [
                                  {
                                    type: "integer",
                                    minimum: -9007199254740991,
                                    maximum: 9007199254740991,
                                  },
                                  {
                                    type: "null",
                                  },
                                ],
                              },
                              projectId: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              lastCompletedStep: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              name: {
                                type: "string",
                              },
                              hasBreakApproval: {
                                type: "boolean",
                              },
                              hasQueue: {
                                type: "boolean",
                              },
                              timezone: {
                                type: "string",
                              },
                              createdAt: {
                                type: "string",
                                format: "date-time",
                                description: "ISO-8601 timestamp",
                              },
                              updatedAt: {
                                type: "string",
                                format: "date-time",
                                description: "ISO-8601 timestamp",
                              },
                              deletedAt: {
                                anyOf: [
                                  {
                                    type: "string",
                                    format: "date-time",
                                    description: "ISO-8601 timestamp",
                                  },
                                  {
                                    type: "null",
                                  },
                                ],
                              },
                            },
                            required: [
                              "id",
                              "createdById",
                              "editedById",
                              "projectId",
                              "lastCompletedStep",
                              "name",
                              "hasBreakApproval",
                              "hasQueue",
                              "timezone",
                              "createdAt",
                              "updatedAt",
                              "deletedAt",
                            ],
                            additionalProperties: false,
                          },
                          user: {
                            type: "object",
                            properties: {
                              id: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              twwId: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              email: {
                                type: "string",
                              },
                              fullName: {
                                type: "string",
                              },
                              orgUnit: {
                                type: "string",
                              },
                              managerId: {
                                anyOf: [
                                  {
                                    type: "integer",
                                    minimum: -9007199254740991,
                                    maximum: 9007199254740991,
                                  },
                                  {
                                    type: "null",
                                  },
                                ],
                              },
                              active: {
                                type: "boolean",
                              },
                              manager: {
                                anyOf: [
                                  {
                                    type: "object",
                                    properties: {
                                      id: {
                                        type: "integer",
                                        minimum: -9007199254740991,
                                        maximum: 9007199254740991,
                                      },
                                      twwId: {
                                        type: "integer",
                                        minimum: -9007199254740991,
                                        maximum: 9007199254740991,
                                      },
                                      email: {
                                        type: "string",
                                      },
                                      fullName: {
                                        type: "string",
                                      },
                                    },
                                    required: [
                                      "id",
                                      "twwId",
                                      "email",
                                      "fullName",
                                    ],
                                    additionalProperties: false,
                                  },
                                  {
                                    type: "null",
                                  },
                                ],
                              },
                            },
                            required: [
                              "id",
                              "twwId",
                              "email",
                              "fullName",
                              "orgUnit",
                              "managerId",
                              "active",
                            ],
                            additionalProperties: false,
                          },
                        },
                        required: ["userId", "teamId", "role", "team"],
                        additionalProperties: false,
                      },
                    },
                    metadata: {
                      type: "object",
                      properties: {
                        totalCount: {
                          type: "number",
                        },
                        page: {
                          type: "number",
                        },
                        pageSize: {
                          type: "number",
                        },
                        totalPages: {
                          type: "number",
                        },
                      },
                      required: ["totalCount"],
                      additionalProperties: false,
                    },
                  },
                  required: ["items", "metadata"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "path",
            name: "projectId",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
          {
            in: "path",
            name: "teamId",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
          {
            in: "query",
            name: "teamId",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "userId",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "search",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.id",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.twwId",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.email",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.fullName",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.orgUnit",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.managerId",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.active",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.manager.id",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.manager.twwId",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.manager.email",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.manager.fullName",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.manager.orgUnit",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.manager.managerId",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.manager.active",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "sorts",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "page",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              default: 1,
              type: "number",
              minimum: 1,
            },
          },
          {
            in: "query",
            name: "pageSize",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "number",
              minimum: 1,
            },
          },
        ],
        tags: ["team-members"],
        summary: "List all team members",
        security: [
          {
            default: [],
          },
        ],
      },
      put: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    members: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          userId: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          teamId: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          role: {
                            type: "string",
                            enum: ["agent", "time-manager"],
                          },
                          team: {
                            type: "object",
                            properties: {
                              id: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              createdById: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              editedById: {
                                anyOf: [
                                  {
                                    type: "integer",
                                    minimum: -9007199254740991,
                                    maximum: 9007199254740991,
                                  },
                                  {
                                    type: "null",
                                  },
                                ],
                              },
                              projectId: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              lastCompletedStep: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              name: {
                                type: "string",
                              },
                              hasBreakApproval: {
                                type: "boolean",
                              },
                              hasQueue: {
                                type: "boolean",
                              },
                              timezone: {
                                type: "string",
                              },
                              createdAt: {
                                type: "string",
                                format: "date-time",
                                description: "ISO-8601 timestamp",
                              },
                              updatedAt: {
                                type: "string",
                                format: "date-time",
                                description: "ISO-8601 timestamp",
                              },
                              deletedAt: {
                                anyOf: [
                                  {
                                    type: "string",
                                    format: "date-time",
                                    description: "ISO-8601 timestamp",
                                  },
                                  {
                                    type: "null",
                                  },
                                ],
                              },
                            },
                            required: [
                              "id",
                              "createdById",
                              "editedById",
                              "projectId",
                              "lastCompletedStep",
                              "name",
                              "hasBreakApproval",
                              "hasQueue",
                              "timezone",
                              "createdAt",
                              "updatedAt",
                              "deletedAt",
                            ],
                            additionalProperties: false,
                          },
                          user: {
                            type: "object",
                            properties: {
                              id: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              twwId: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              email: {
                                type: "string",
                              },
                              fullName: {
                                type: "string",
                              },
                              orgUnit: {
                                type: "string",
                              },
                              managerId: {
                                anyOf: [
                                  {
                                    type: "integer",
                                    minimum: -9007199254740991,
                                    maximum: 9007199254740991,
                                  },
                                  {
                                    type: "null",
                                  },
                                ],
                              },
                              active: {
                                type: "boolean",
                              },
                              manager: {
                                anyOf: [
                                  {
                                    type: "object",
                                    properties: {
                                      id: {
                                        type: "integer",
                                        minimum: -9007199254740991,
                                        maximum: 9007199254740991,
                                      },
                                      twwId: {
                                        type: "integer",
                                        minimum: -9007199254740991,
                                        maximum: 9007199254740991,
                                      },
                                      email: {
                                        type: "string",
                                      },
                                      fullName: {
                                        type: "string",
                                      },
                                    },
                                    required: [
                                      "id",
                                      "twwId",
                                      "email",
                                      "fullName",
                                    ],
                                    additionalProperties: false,
                                  },
                                  {
                                    type: "null",
                                  },
                                ],
                              },
                            },
                            required: [
                              "id",
                              "twwId",
                              "email",
                              "fullName",
                              "orgUnit",
                              "managerId",
                              "active",
                            ],
                            additionalProperties: false,
                          },
                        },
                        required: ["userId", "teamId", "role", "team"],
                        additionalProperties: false,
                      },
                    },
                  },
                  required: ["members"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "path",
            name: "projectId",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
          {
            in: "path",
            name: "teamId",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
        ],
        tags: ["team-members"],
        summary: "Update all team members at once",
        description:
          "This endpoint removes all elements that are not in the request and ensures all will be saved that are in the request in an upsert manner.\nThe upsert key used in the request is `userId`.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $schema: "https://json-schema.org/draft/2020-12/schema",
                type: "object",
                properties: {
                  members: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        userId: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        role: {
                          type: "string",
                          enum: ["agent", "time-manager"],
                        },
                      },
                      required: ["userId", "role"],
                      additionalProperties: false,
                    },
                  },
                },
                required: ["members"],
                additionalProperties: false,
              },
            },
          },
        },
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/teams/{teamId}/intervals": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    intervals: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          id: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          breakDefaultCount: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          breakLunchCount: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          startTime: {
                            type: "string",
                            format: "date-time",
                            description: "ISO-8601 timestamp",
                          },
                          endTime: {
                            type: "string",
                            format: "date-time",
                            description: "ISO-8601 timestamp",
                          },
                          weekly: {
                            type: "boolean",
                          },
                        },
                        required: [
                          "id",
                          "breakDefaultCount",
                          "breakLunchCount",
                          "startTime",
                          "endTime",
                          "weekly",
                        ],
                        additionalProperties: false,
                      },
                    },
                  },
                  required: ["intervals"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "path",
            name: "teamId",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
          {
            in: "query",
            name: "from",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              example: "2025-01-01",
              type: "string",
              format: "date-time",
              description: "ISO-8601 timestamp",
            },
            description: "ISO-8601 timestamp",
            example: "2025-01-01",
          },
          {
            in: "query",
            name: "to",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              example: "2025-01-08",
              type: "string",
              format: "date-time",
              description: "ISO-8601 timestamp",
            },
            description: "ISO-8601 timestamp",
            example: "2025-01-08",
          },
        ],
        tags: ["team-intervals"],
        summary: "List all team intervals",
        security: [
          {
            default: [],
          },
        ],
      },
      put: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {},
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "path",
            name: "teamId",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
          {
            in: "path",
            name: "teamId",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
        ],
        tags: ["team-intervals"],
        summary: "Update all team intervals at once between from and to.",
        description:
          "This endpoint removes all elements between from and to (null for either means that we are dealing with weekly regular intervals) that are not in the request and ensures all will be saved that are in the request in an upsert manner.\n  The upsert key used in the request is `id`, if left `undefined` it is always created.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $schema: "https://json-schema.org/draft/2020-12/schema",
                type: "object",
                properties: {
                  intervals: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        breakDefaultCount: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        breakLunchCount: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        startTime: {
                          type: "string",
                          format: "date-time",
                          description: "ISO-8601 timestamp",
                        },
                        endTime: {
                          type: "string",
                          format: "date-time",
                          description: "ISO-8601 timestamp",
                        },
                        weekly: {
                          type: "boolean",
                        },
                      },
                      required: [
                        "breakDefaultCount",
                        "breakLunchCount",
                        "startTime",
                        "endTime",
                        "weekly",
                      ],
                      additionalProperties: false,
                    },
                  },
                  from: {
                    type: "string",
                    format: "date-time",
                    description: "ISO-8601 timestamp",
                  },
                  to: {
                    type: "string",
                    format: "date-time",
                    description: "ISO-8601 timestamp",
                  },
                },
                required: ["intervals", "from", "to"],
                additionalProperties: false,
              },
            },
          },
        },
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/projects/{projectId}/teams/{teamId}/activity-types": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    teamActivityTypes: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          id: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          teamId: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          activityTypeId: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                        },
                        required: ["id", "teamId", "activityTypeId"],
                        additionalProperties: false,
                      },
                    },
                  },
                  required: ["teamActivityTypes"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "path",
            name: "projectId",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
          {
            in: "path",
            name: "teamId",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
        ],
        tags: ["team-activity-types"],
        security: [
          {
            default: [],
          },
        ],
      },
      put: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    teamActivityTypes: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          id: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          teamId: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          activityTypeId: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                        },
                        required: ["id", "teamId", "activityTypeId"],
                        additionalProperties: false,
                      },
                    },
                  },
                  required: ["teamActivityTypes"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "path",
            name: "projectId",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
          {
            in: "path",
            name: "teamId",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
          {
            in: "path",
            name: "projectId",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
          {
            in: "path",
            name: "teamId",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
        ],
        tags: ["team-activity-types"],
        summary: "Update all team activity types at once",
        description:
          "This endpoint removes all elements that are not in the request and ensures all will be saved that are in the request in an upsert manner.\n  The upsert key used in the request is `id`, if left `undefined` it is always created.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $schema: "https://json-schema.org/draft/2020-12/schema",
                type: "object",
                properties: {
                  teamActivityTypes: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        teamId: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        activityTypeId: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                      },
                      required: ["teamId", "activityTypeId"],
                      additionalProperties: false,
                    },
                  },
                },
                required: ["teamActivityTypes"],
                additionalProperties: false,
              },
            },
          },
        },
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/projects/{projectId}/templates/intervals": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    items: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          id: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          projectId: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          name: {
                            type: "string",
                          },
                        },
                        required: ["id", "projectId", "name"],
                        additionalProperties: false,
                      },
                    },
                    metadata: {
                      type: "object",
                      properties: {
                        totalCount: {
                          type: "number",
                        },
                        page: {
                          type: "number",
                        },
                        pageSize: {
                          type: "number",
                        },
                        totalPages: {
                          type: "number",
                        },
                      },
                      required: ["totalCount"],
                      additionalProperties: false,
                    },
                  },
                  required: ["items", "metadata"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "path",
            name: "projectId",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
          {
            in: "query",
            name: "id",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "projectId",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "name",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "createdAt",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "updatedAt",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "sorts",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "page",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              default: 1,
              type: "number",
              minimum: 1,
            },
          },
          {
            in: "query",
            name: "pageSize",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "number",
              minimum: 1,
            },
          },
        ],
        tags: ["project-interval-templates"],
        summary: "List all interval templates for a project",
        description:
          "This endpoint returns all interval templates for a project. It is searchable by template name using `search` field.",
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/projects/{projectId}/templates/{id}": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    id: {
                      type: "integer",
                      minimum: -9007199254740991,
                      maximum: 9007199254740991,
                    },
                    projectId: {
                      type: "integer",
                      minimum: -9007199254740991,
                      maximum: 9007199254740991,
                    },
                    name: {
                      type: "string",
                    },
                    intervals: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          id: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          breakDefaultCount: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          breakLunchCount: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          startTime: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          endTime: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                        },
                        required: [
                          "id",
                          "breakDefaultCount",
                          "breakLunchCount",
                          "startTime",
                          "endTime",
                        ],
                        additionalProperties: false,
                      },
                    },
                  },
                  required: ["id", "projectId", "name", "intervals"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "path",
            name: "projectId",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
          {
            in: "path",
            name: "id",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
        ],
        tags: ["project-interval-templates"],
        summary: "Get an interval template of a project",
        security: [
          {
            default: [],
          },
        ],
      },
      put: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    id: {
                      type: "integer",
                      minimum: -9007199254740991,
                      maximum: 9007199254740991,
                    },
                    projectId: {
                      type: "integer",
                      minimum: -9007199254740991,
                      maximum: 9007199254740991,
                    },
                    name: {
                      type: "string",
                    },
                    intervals: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          id: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          breakDefaultCount: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          breakLunchCount: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          startTime: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          endTime: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                        },
                        required: [
                          "id",
                          "breakDefaultCount",
                          "breakLunchCount",
                          "startTime",
                          "endTime",
                        ],
                        additionalProperties: false,
                      },
                    },
                  },
                  required: ["id", "projectId", "name", "intervals"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "path",
            name: "projectId",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
          {
            in: "path",
            name: "id",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
        ],
        tags: ["project-interval-templates"],
        summary: "Update interval template for a project",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $schema: "https://json-schema.org/draft/2020-12/schema",
                type: "object",
                properties: {
                  name: {
                    type: "string",
                    minLength: 1,
                  },
                  intervals: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        breakDefaultCount: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        breakLunchCount: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        startTime: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        endTime: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                      },
                      required: [
                        "breakDefaultCount",
                        "breakLunchCount",
                        "startTime",
                        "endTime",
                      ],
                      additionalProperties: false,
                    },
                  },
                },
                required: ["name", "intervals"],
                additionalProperties: false,
              },
            },
          },
        },
        security: [
          {
            default: [],
          },
        ],
      },
      delete: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    id: {
                      type: "integer",
                      minimum: -9007199254740991,
                      maximum: 9007199254740991,
                    },
                    projectId: {
                      type: "integer",
                      minimum: -9007199254740991,
                      maximum: 9007199254740991,
                    },
                    name: {
                      type: "string",
                    },
                    intervals: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          id: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          breakDefaultCount: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          breakLunchCount: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          startTime: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          endTime: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                        },
                        required: [
                          "id",
                          "breakDefaultCount",
                          "breakLunchCount",
                          "startTime",
                          "endTime",
                        ],
                        additionalProperties: false,
                      },
                    },
                  },
                  required: ["id", "projectId", "name", "intervals"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "path",
            name: "projectId",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
          {
            in: "path",
            name: "id",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
        ],
        tags: ["project-interval-templates"],
        summary: "Delete an interval template of a project",
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/projects/{projectId}/templates": {
      post: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    id: {
                      type: "integer",
                      minimum: -9007199254740991,
                      maximum: 9007199254740991,
                    },
                    projectId: {
                      type: "integer",
                      minimum: -9007199254740991,
                      maximum: 9007199254740991,
                    },
                    name: {
                      type: "string",
                    },
                    intervals: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          id: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          breakDefaultCount: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          breakLunchCount: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          startTime: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          endTime: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                        },
                        required: [
                          "id",
                          "breakDefaultCount",
                          "breakLunchCount",
                          "startTime",
                          "endTime",
                        ],
                        additionalProperties: false,
                      },
                    },
                  },
                  required: ["id", "projectId", "name", "intervals"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "path",
            name: "projectId",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
        ],
        tags: ["project-interval-templates"],
        summary: "Create an interval template for a project",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $schema: "https://json-schema.org/draft/2020-12/schema",
                type: "object",
                properties: {
                  name: {
                    type: "string",
                    minLength: 1,
                  },
                  intervals: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        breakDefaultCount: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        breakLunchCount: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        startTime: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                        endTime: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                      },
                      required: [
                        "breakDefaultCount",
                        "breakLunchCount",
                        "startTime",
                        "endTime",
                      ],
                      additionalProperties: false,
                    },
                  },
                },
                required: ["name", "intervals"],
                additionalProperties: false,
              },
            },
          },
        },
        security: [
          {
            default: [],
          },
        ],
      },
    },
    "/api/projects/{projectId}/members": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    items: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          userId: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          projectId: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          user: {
                            type: "object",
                            properties: {
                              id: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              twwId: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              email: {
                                type: "string",
                              },
                              fullName: {
                                type: "string",
                              },
                              orgUnit: {
                                type: "string",
                              },
                              managerId: {
                                anyOf: [
                                  {
                                    type: "integer",
                                    minimum: -9007199254740991,
                                    maximum: 9007199254740991,
                                  },
                                  {
                                    type: "null",
                                  },
                                ],
                              },
                              active: {
                                type: "boolean",
                              },
                              manager: {
                                anyOf: [
                                  {
                                    type: "object",
                                    properties: {
                                      id: {
                                        type: "integer",
                                        minimum: -9007199254740991,
                                        maximum: 9007199254740991,
                                      },
                                      twwId: {
                                        type: "integer",
                                        minimum: -9007199254740991,
                                        maximum: 9007199254740991,
                                      },
                                      email: {
                                        type: "string",
                                      },
                                      fullName: {
                                        type: "string",
                                      },
                                    },
                                    required: [
                                      "id",
                                      "twwId",
                                      "email",
                                      "fullName",
                                    ],
                                    additionalProperties: false,
                                  },
                                  {
                                    type: "null",
                                  },
                                ],
                              },
                              onTeam: {
                                type: "array",
                                items: {
                                  type: "object",
                                  properties: {
                                    userId: {
                                      type: "integer",
                                      minimum: -9007199254740991,
                                      maximum: 9007199254740991,
                                    },
                                    teamId: {
                                      type: "integer",
                                      minimum: -9007199254740991,
                                      maximum: 9007199254740991,
                                    },
                                    role: {
                                      type: "string",
                                      enum: ["agent", "time-manager"],
                                    },
                                    team: {
                                      type: "object",
                                      properties: {
                                        id: {
                                          type: "integer",
                                          minimum: -9007199254740991,
                                          maximum: 9007199254740991,
                                        },
                                        createdById: {
                                          type: "integer",
                                          minimum: -9007199254740991,
                                          maximum: 9007199254740991,
                                        },
                                        editedById: {
                                          anyOf: [
                                            {
                                              type: "integer",
                                              minimum: -9007199254740991,
                                              maximum: 9007199254740991,
                                            },
                                            {
                                              type: "null",
                                            },
                                          ],
                                        },
                                        projectId: {
                                          type: "integer",
                                          minimum: -9007199254740991,
                                          maximum: 9007199254740991,
                                        },
                                        lastCompletedStep: {
                                          type: "integer",
                                          minimum: -9007199254740991,
                                          maximum: 9007199254740991,
                                        },
                                        name: {
                                          type: "string",
                                        },
                                        hasBreakApproval: {
                                          type: "boolean",
                                        },
                                        hasQueue: {
                                          type: "boolean",
                                        },
                                        timezone: {
                                          type: "string",
                                        },
                                        createdAt: {
                                          type: "string",
                                          format: "date-time",
                                          description: "ISO-8601 timestamp",
                                        },
                                        updatedAt: {
                                          type: "string",
                                          format: "date-time",
                                          description: "ISO-8601 timestamp",
                                        },
                                        deletedAt: {
                                          anyOf: [
                                            {
                                              type: "string",
                                              format: "date-time",
                                              description: "ISO-8601 timestamp",
                                            },
                                            {
                                              type: "null",
                                            },
                                          ],
                                        },
                                      },
                                      required: [
                                        "id",
                                        "createdById",
                                        "editedById",
                                        "projectId",
                                        "lastCompletedStep",
                                        "name",
                                        "hasBreakApproval",
                                        "hasQueue",
                                        "timezone",
                                        "createdAt",
                                        "updatedAt",
                                        "deletedAt",
                                      ],
                                      additionalProperties: false,
                                    },
                                    user: {
                                      type: "object",
                                      properties: {
                                        id: {
                                          type: "integer",
                                          minimum: -9007199254740991,
                                          maximum: 9007199254740991,
                                        },
                                        twwId: {
                                          type: "integer",
                                          minimum: -9007199254740991,
                                          maximum: 9007199254740991,
                                        },
                                        email: {
                                          type: "string",
                                        },
                                        fullName: {
                                          type: "string",
                                        },
                                        orgUnit: {
                                          type: "string",
                                        },
                                        managerId: {
                                          anyOf: [
                                            {
                                              type: "integer",
                                              minimum: -9007199254740991,
                                              maximum: 9007199254740991,
                                            },
                                            {
                                              type: "null",
                                            },
                                          ],
                                        },
                                        active: {
                                          type: "boolean",
                                        },
                                        manager: {
                                          anyOf: [
                                            {
                                              type: "object",
                                              properties: {
                                                id: {
                                                  type: "integer",
                                                  minimum: -9007199254740991,
                                                  maximum: 9007199254740991,
                                                },
                                                twwId: {
                                                  type: "integer",
                                                  minimum: -9007199254740991,
                                                  maximum: 9007199254740991,
                                                },
                                                email: {
                                                  type: "string",
                                                },
                                                fullName: {
                                                  type: "string",
                                                },
                                              },
                                              required: [
                                                "id",
                                                "twwId",
                                                "email",
                                                "fullName",
                                              ],
                                              additionalProperties: false,
                                            },
                                            {
                                              type: "null",
                                            },
                                          ],
                                        },
                                      },
                                      required: [
                                        "id",
                                        "twwId",
                                        "email",
                                        "fullName",
                                        "orgUnit",
                                        "managerId",
                                        "active",
                                      ],
                                      additionalProperties: false,
                                    },
                                  },
                                  required: [
                                    "userId",
                                    "teamId",
                                    "role",
                                    "team",
                                  ],
                                  additionalProperties: false,
                                },
                              },
                            },
                            required: [
                              "id",
                              "twwId",
                              "email",
                              "fullName",
                              "orgUnit",
                              "managerId",
                              "active",
                            ],
                            additionalProperties: false,
                          },
                          project: {
                            type: "object",
                            properties: {
                              id: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              name: {
                                type: "string",
                              },
                              createdById: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              editedById: {
                                anyOf: [
                                  {
                                    type: "integer",
                                    minimum: -9007199254740991,
                                    maximum: 9007199254740991,
                                  },
                                  {
                                    type: "null",
                                  },
                                ],
                              },
                              clientId: {
                                anyOf: [
                                  {
                                    type: "integer",
                                    minimum: -9007199254740991,
                                    maximum: 9007199254740991,
                                  },
                                  {
                                    type: "null",
                                  },
                                ],
                              },
                              lastCompletedStep: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              createdAt: {
                                type: "string",
                                format: "date-time",
                                description: "ISO-8601 timestamp",
                              },
                              updatedAt: {
                                type: "string",
                                format: "date-time",
                                description: "ISO-8601 timestamp",
                              },
                              deletedAt: {
                                anyOf: [
                                  {
                                    type: "string",
                                    format: "date-time",
                                    description: "ISO-8601 timestamp",
                                  },
                                  {
                                    type: "null",
                                  },
                                ],
                              },
                            },
                            required: [
                              "id",
                              "name",
                              "createdById",
                              "editedById",
                              "clientId",
                              "lastCompletedStep",
                              "createdAt",
                              "updatedAt",
                              "deletedAt",
                            ],
                            additionalProperties: false,
                          },
                        },
                        required: ["userId", "projectId", "project"],
                        additionalProperties: false,
                      },
                    },
                    metadata: {
                      type: "object",
                      properties: {
                        totalCount: {
                          type: "number",
                        },
                        page: {
                          type: "number",
                        },
                        pageSize: {
                          type: "number",
                        },
                        totalPages: {
                          type: "number",
                        },
                      },
                      required: ["totalCount"],
                      additionalProperties: false,
                    },
                  },
                  required: ["items", "metadata"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "path",
            name: "projectId",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
          {
            in: "query",
            name: "projectId",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "userId",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "search",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.id",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.twwId",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.email",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.fullName",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.orgUnit",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.managerId",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.active",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.search",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.manager.id",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.manager.twwId",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.manager.email",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.manager.fullName",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.manager.orgUnit",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.manager.managerId",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "user.manager.active",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "sorts",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "string",
            },
          },
          {
            in: "query",
            name: "page",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              default: 1,
              type: "number",
              minimum: 1,
            },
          },
          {
            in: "query",
            name: "pageSize",
            required: false,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "number",
              minimum: 1,
            },
          },
        ],
        tags: ["project-members"],
        summary: "List all project members",
        security: [
          {
            default: [],
          },
        ],
      },
      put: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    members: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          userId: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          projectId: {
                            type: "integer",
                            minimum: -9007199254740991,
                            maximum: 9007199254740991,
                          },
                          user: {
                            type: "object",
                            properties: {
                              id: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              twwId: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              email: {
                                type: "string",
                              },
                              fullName: {
                                type: "string",
                              },
                              orgUnit: {
                                type: "string",
                              },
                              managerId: {
                                anyOf: [
                                  {
                                    type: "integer",
                                    minimum: -9007199254740991,
                                    maximum: 9007199254740991,
                                  },
                                  {
                                    type: "null",
                                  },
                                ],
                              },
                              active: {
                                type: "boolean",
                              },
                              manager: {
                                anyOf: [
                                  {
                                    type: "object",
                                    properties: {
                                      id: {
                                        type: "integer",
                                        minimum: -9007199254740991,
                                        maximum: 9007199254740991,
                                      },
                                      twwId: {
                                        type: "integer",
                                        minimum: -9007199254740991,
                                        maximum: 9007199254740991,
                                      },
                                      email: {
                                        type: "string",
                                      },
                                      fullName: {
                                        type: "string",
                                      },
                                    },
                                    required: [
                                      "id",
                                      "twwId",
                                      "email",
                                      "fullName",
                                    ],
                                    additionalProperties: false,
                                  },
                                  {
                                    type: "null",
                                  },
                                ],
                              },
                              onTeam: {
                                type: "array",
                                items: {
                                  type: "object",
                                  properties: {
                                    userId: {
                                      type: "integer",
                                      minimum: -9007199254740991,
                                      maximum: 9007199254740991,
                                    },
                                    teamId: {
                                      type: "integer",
                                      minimum: -9007199254740991,
                                      maximum: 9007199254740991,
                                    },
                                    role: {
                                      type: "string",
                                      enum: ["agent", "time-manager"],
                                    },
                                    team: {
                                      type: "object",
                                      properties: {
                                        id: {
                                          type: "integer",
                                          minimum: -9007199254740991,
                                          maximum: 9007199254740991,
                                        },
                                        createdById: {
                                          type: "integer",
                                          minimum: -9007199254740991,
                                          maximum: 9007199254740991,
                                        },
                                        editedById: {
                                          anyOf: [
                                            {
                                              type: "integer",
                                              minimum: -9007199254740991,
                                              maximum: 9007199254740991,
                                            },
                                            {
                                              type: "null",
                                            },
                                          ],
                                        },
                                        projectId: {
                                          type: "integer",
                                          minimum: -9007199254740991,
                                          maximum: 9007199254740991,
                                        },
                                        lastCompletedStep: {
                                          type: "integer",
                                          minimum: -9007199254740991,
                                          maximum: 9007199254740991,
                                        },
                                        name: {
                                          type: "string",
                                        },
                                        hasBreakApproval: {
                                          type: "boolean",
                                        },
                                        hasQueue: {
                                          type: "boolean",
                                        },
                                        timezone: {
                                          type: "string",
                                        },
                                        createdAt: {
                                          type: "string",
                                          format: "date-time",
                                          description: "ISO-8601 timestamp",
                                        },
                                        updatedAt: {
                                          type: "string",
                                          format: "date-time",
                                          description: "ISO-8601 timestamp",
                                        },
                                        deletedAt: {
                                          anyOf: [
                                            {
                                              type: "string",
                                              format: "date-time",
                                              description: "ISO-8601 timestamp",
                                            },
                                            {
                                              type: "null",
                                            },
                                          ],
                                        },
                                      },
                                      required: [
                                        "id",
                                        "createdById",
                                        "editedById",
                                        "projectId",
                                        "lastCompletedStep",
                                        "name",
                                        "hasBreakApproval",
                                        "hasQueue",
                                        "timezone",
                                        "createdAt",
                                        "updatedAt",
                                        "deletedAt",
                                      ],
                                      additionalProperties: false,
                                    },
                                    user: {
                                      type: "object",
                                      properties: {
                                        id: {
                                          type: "integer",
                                          minimum: -9007199254740991,
                                          maximum: 9007199254740991,
                                        },
                                        twwId: {
                                          type: "integer",
                                          minimum: -9007199254740991,
                                          maximum: 9007199254740991,
                                        },
                                        email: {
                                          type: "string",
                                        },
                                        fullName: {
                                          type: "string",
                                        },
                                        orgUnit: {
                                          type: "string",
                                        },
                                        managerId: {
                                          anyOf: [
                                            {
                                              type: "integer",
                                              minimum: -9007199254740991,
                                              maximum: 9007199254740991,
                                            },
                                            {
                                              type: "null",
                                            },
                                          ],
                                        },
                                        active: {
                                          type: "boolean",
                                        },
                                        manager: {
                                          anyOf: [
                                            {
                                              type: "object",
                                              properties: {
                                                id: {
                                                  type: "integer",
                                                  minimum: -9007199254740991,
                                                  maximum: 9007199254740991,
                                                },
                                                twwId: {
                                                  type: "integer",
                                                  minimum: -9007199254740991,
                                                  maximum: 9007199254740991,
                                                },
                                                email: {
                                                  type: "string",
                                                },
                                                fullName: {
                                                  type: "string",
                                                },
                                              },
                                              required: [
                                                "id",
                                                "twwId",
                                                "email",
                                                "fullName",
                                              ],
                                              additionalProperties: false,
                                            },
                                            {
                                              type: "null",
                                            },
                                          ],
                                        },
                                      },
                                      required: [
                                        "id",
                                        "twwId",
                                        "email",
                                        "fullName",
                                        "orgUnit",
                                        "managerId",
                                        "active",
                                      ],
                                      additionalProperties: false,
                                    },
                                  },
                                  required: [
                                    "userId",
                                    "teamId",
                                    "role",
                                    "team",
                                  ],
                                  additionalProperties: false,
                                },
                              },
                            },
                            required: [
                              "id",
                              "twwId",
                              "email",
                              "fullName",
                              "orgUnit",
                              "managerId",
                              "active",
                            ],
                            additionalProperties: false,
                          },
                          project: {
                            type: "object",
                            properties: {
                              id: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              name: {
                                type: "string",
                              },
                              createdById: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              editedById: {
                                anyOf: [
                                  {
                                    type: "integer",
                                    minimum: -9007199254740991,
                                    maximum: 9007199254740991,
                                  },
                                  {
                                    type: "null",
                                  },
                                ],
                              },
                              clientId: {
                                anyOf: [
                                  {
                                    type: "integer",
                                    minimum: -9007199254740991,
                                    maximum: 9007199254740991,
                                  },
                                  {
                                    type: "null",
                                  },
                                ],
                              },
                              lastCompletedStep: {
                                type: "integer",
                                minimum: -9007199254740991,
                                maximum: 9007199254740991,
                              },
                              createdAt: {
                                type: "string",
                                format: "date-time",
                                description: "ISO-8601 timestamp",
                              },
                              updatedAt: {
                                type: "string",
                                format: "date-time",
                                description: "ISO-8601 timestamp",
                              },
                              deletedAt: {
                                anyOf: [
                                  {
                                    type: "string",
                                    format: "date-time",
                                    description: "ISO-8601 timestamp",
                                  },
                                  {
                                    type: "null",
                                  },
                                ],
                              },
                            },
                            required: [
                              "id",
                              "name",
                              "createdById",
                              "editedById",
                              "clientId",
                              "lastCompletedStep",
                              "createdAt",
                              "updatedAt",
                              "deletedAt",
                            ],
                            additionalProperties: false,
                          },
                        },
                        required: ["userId", "projectId", "project"],
                        additionalProperties: false,
                      },
                    },
                  },
                  required: ["members"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
            description: "Success",
          },
          "400": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "BadRequest",
                    },
                    statusCode: {
                      type: "number",
                      const: 400,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "401": {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "Unauthorized",
                    },
                    statusCode: {
                      type: "number",
                      const: 403,
                    },
                    message: {
                      type: "string",
                    },
                    details: {
                      type: "object",
                      properties: {
                        reason: {
                          type: "string",
                          example: "expired-token",
                        },
                        tokenType: {
                          example: "access",
                          type: "string",
                        },
                      },
                      required: ["reason"],
                      additionalProperties: false,
                    },
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
          "404": {
            description: "Not found",
            content: {
              "application/json": {
                schema: {
                  $schema: "https://json-schema.org/draft/2020-12/schema",
                  type: "object",
                  properties: {
                    error: {
                      type: "string",
                      const: "NotFound",
                    },
                    statusCode: {
                      type: "number",
                      const: 404,
                    },
                    message: {
                      type: "string",
                    },
                    details: {},
                  },
                  required: ["error", "statusCode", "message", "details"],
                  additionalProperties: false,
                  optional: false,
                },
              },
            },
          },
        },
        parameters: [
          {
            in: "path",
            name: "projectId",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
          {
            in: "path",
            name: "projectId",
            required: true,
            schema: {
              $schema: "https://json-schema.org/draft/2020-12/schema",
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9007199254740991,
            },
          },
        ],
        tags: ["project-members"],
        summary: "Update all project members at once",
        description:
          "This endpoint removes all elements that are not in the request and ensures all will be saved that are in the request in an upsert manner.\nThe upsert key used in the request is `userId`.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $schema: "https://json-schema.org/draft/2020-12/schema",
                type: "object",
                properties: {
                  members: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        userId: {
                          type: "integer",
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        },
                      },
                      required: ["userId"],
                      additionalProperties: false,
                    },
                  },
                },
                required: ["members"],
                additionalProperties: false,
              },
            },
          },
        },
        security: [
          {
            default: [],
          },
        ],
      },
    },
  },
};
