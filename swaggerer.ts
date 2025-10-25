export default {
  openapi: "3.0.0",
  info: {
    title: "aac-myway",
    description: "Backend documentation for aac-myway",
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
      Cookie: {
        type: "apiKey",
        in: "cookie",
        name: "aac-myway_session",
      },
      "API Token": {
        type: "http",
        scheme: "bearer",
      },
    },
    schemas: {},
  },
  paths: {
    "/.well-known/jwks.json": {
      get: {
        responses: {},
        parameters: [],
        security: [],
      },
    },
    "/oauth/token": {
      post: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    access_token: {
                      type: "string",
                    },
                    token_type: {
                      type: "string",
                      example: "Bearer",
                    },
                    expires_in: {
                      type: "number",
                      minimum: 0,
                    },
                    refresh_token: {
                      type: "string",
                    },
                  },
                  required: ["access_token", "token_type", "expires_in"],
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                anyOf: [
                  {
                    type: "object",
                    properties: {
                      grant_type: {
                        type: "string",
                        example: "client_credentials",
                      },
                      client_id: {
                        type: "string",
                      },
                      client_secret: {
                        type: "string",
                      },
                      resource: {
                        type: "string",
                      },
                    },
                    required: [
                      "grant_type",
                      "client_id",
                      "client_secret",
                      "resource",
                    ],
                  },
                  {
                    type: "object",
                    properties: {
                      grant_type: {
                        type: "string",
                        example: "authorization_code",
                      },
                      client_id: {
                        type: "string",
                      },
                      client_secret: {
                        type: "string",
                      },
                      redirect_uri: {
                        type: "string",
                        example: "https://www.example.com",
                      },
                      code: {
                        type: "string",
                      },
                    },
                    required: [
                      "grant_type",
                      "client_id",
                      "client_secret",
                      "redirect_uri",
                      "code",
                    ],
                  },
                  {
                    type: "object",
                    properties: {
                      grant_type: {
                        type: "string",
                        example: "refresh_token",
                      },
                      refresh_token: {
                        type: "string",
                      },
                      client_id: {
                        type: "string",
                      },
                      client_secret: {
                        type: "string",
                      },
                    },
                    required: [
                      "grant_type",
                      "refresh_token",
                      "client_id",
                      "client_secret",
                    ],
                  },
                ],
              },
            },
            "application/x-www-form-urlencoded": {
              schema: {
                anyOf: [
                  {
                    type: "object",
                    properties: {
                      grant_type: {
                        type: "string",
                        example: "client_credentials",
                      },
                      client_id: {
                        type: "string",
                      },
                      client_secret: {
                        type: "string",
                      },
                      resource: {
                        type: "string",
                      },
                    },
                    required: [
                      "grant_type",
                      "client_id",
                      "client_secret",
                      "resource",
                    ],
                  },
                  {
                    type: "object",
                    properties: {
                      grant_type: {
                        type: "string",
                        example: "authorization_code",
                      },
                      client_id: {
                        type: "string",
                      },
                      client_secret: {
                        type: "string",
                      },
                      redirect_uri: {
                        type: "string",
                        example: "https://www.example.com",
                      },
                      code: {
                        type: "string",
                      },
                    },
                    required: [
                      "grant_type",
                      "client_id",
                      "client_secret",
                      "redirect_uri",
                      "code",
                    ],
                  },
                  {
                    type: "object",
                    properties: {
                      grant_type: {
                        type: "string",
                        example: "refresh_token",
                      },
                      refresh_token: {
                        type: "string",
                      },
                      client_id: {
                        type: "string",
                      },
                      client_secret: {
                        type: "string",
                      },
                    },
                    required: [
                      "grant_type",
                      "refresh_token",
                      "client_id",
                      "client_secret",
                    ],
                  },
                ],
              },
            },
          },
        },
        security: [],
      },
    },
    "/oauth/authorize": {
      get: {
        responses: {
          "200": {
            description:
              "Serve HTML login page when authorization is unsuccessful",
            content: {
              "text/html": {},
            },
          },
          "301": {
            description: "Redirect when the authorization is successful",
            content: {},
          },
        },
        parameters: [
          {
            in: "query",
            name: "state",
            required: false,
            schema: {
              type: "string",
            },
          },
          {
            in: "query",
            name: "response_type",
            required: true,
            schema: {
              type: "string",
              example: "code",
            },
            example: "code",
          },
          {
            in: "query",
            name: "redirect_uri",
            required: true,
            schema: {
              type: "string",
              example: "https://www.example.com",
            },
            example: "https://www.example.com",
          },
          {
            in: "query",
            name: "client_id",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],
        security: [
          {
            Cookie: [],
          },
        ],
      },
    },
    "/api/auth/google": {
      post: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {},
                  required: [],
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [],
        summary: "Login with Google",
        tags: ["Auth"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                description: "Google OAuth2 code exchange",
                properties: {
                  code: {
                    type: "string",
                    description: "Authorization code from Google OAuth2",
                  },
                  redirectUri: {
                    type: "string",
                    description: "Redirect URI used in the OAuth2 flow",
                  },
                },
                required: ["code", "redirectUri"],
              },
            },
          },
        },
        security: [],
      },
    },
    "/api/auth/password": {
      post: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {},
                  required: [],
                },
              },
            },
            description: "Success",
          },
          "403": {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {},
                  required: [],
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [],
        summary: "Login with Password",
        tags: ["Auth"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  email: {
                    type: "string",
                  },
                  password: {
                    type: "string",
                  },
                },
                required: ["email", "password"],
              },
            },
          },
        },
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
                  type: "object",
                  properties: {},
                  required: [],
                },
              },
            },
            description: "Success",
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
            example: "aac-myway_session={value}",
          },
        ],
        summary: "Logout",
        description:
          "Drop session cookie and incase provided also remove it from redis",
        tags: ["Auth"],
        security: [],
      },
    },
    "/api/auth/forgot-password": {
      post: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {},
                  required: [],
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [],
        summary: "Request password reset",
        description:
          "Send password reset email with token. Always returns success for security.",
        tags: ["Auth"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  email: {
                    type: "string",
                    pattern:
                      "^(?!\\.)(?!.*\\.\\.)([A-Z0-9_'+\\-\\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\\-]*\\.)+[A-Z]{2,}$",
                    example: "jane.doe@example.com",
                  },
                },
                required: ["email"],
              },
            },
          },
        },
        security: [],
      },
    },
    "/api/auth/reset-password": {
      post: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {},
                  required: [],
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [],
        summary: "Reset password with token",
        description:
          "Reset user password using token from forgot-password email",
        tags: ["Auth"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  token: {
                    type: "string",
                  },
                  password: {
                    type: "string",
                    minLength: 8,
                  },
                },
                required: ["token", "password"],
              },
            },
          },
        },
        security: [],
      },
    },
    "/api/auth/me": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    app: {
                      type: "object",
                      properties: {
                        id: {
                          type: "string",
                        },
                        name: {
                          type: "string",
                        },
                        icon: {
                          type: "string",
                        },
                      },
                      required: ["id", "name", "icon"],
                    },
                    user: {
                      type: "object",
                      properties: {
                        id: {
                          type: "string",
                        },
                        fullName: {
                          type: "string",
                        },
                        email: {
                          type: "string",
                          pattern:
                            "^(?!\\.)(?!.*\\.\\.)([A-Z0-9_'+\\-\\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\\-]*\\.)+[A-Z]{2,}$",
                          example: "jane.doe@example.com",
                        },
                        isActive: {
                          type: "boolean",
                        },
                        profilePic: {
                          nullable: true,
                          type: "string",
                        },
                      },
                      required: [
                        "id",
                        "fullName",
                        "email",
                        "isActive",
                        "profilePic",
                      ],
                    },
                    google: {
                      type: "object",
                      properties: {
                        email: {
                          type: "string",
                          pattern:
                            "^(?!\\.)(?!.*\\.\\.)([A-Z0-9_'+\\-\\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\\-]*\\.)+[A-Z]{2,}$",
                          example: "jane.doe@example.com",
                        },
                        email_verified: {
                          type: "boolean",
                        },
                        name: {
                          type: "string",
                        },
                        picture: {
                          type: "string",
                          example: "https://www.example.com",
                        },
                        given_name: {
                          type: "string",
                        },
                        family_name: {
                          type: "string",
                        },
                      },
                      required: [],
                    },
                    permissions: {
                      type: "array",
                      items: {
                        type: "string",
                      },
                    },
                    dataAccesses: {
                      description: "Record<string, array>",
                      type: "object",
                    },
                  },
                  required: ["permissions", "dataAccesses"],
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [],
        summary: "Return authed user",
        tags: ["Auth"],
        security: [
          {
            "API Token": [],
          },
          {
            Cookie: [],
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
                  type: "object",
                  properties: {
                    items: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          id: {
                            type: "string",
                          },
                          type: {
                            type: "string",
                          },
                          fullName: {
                            type: "string",
                          },
                          email: {
                            type: "string",
                          },
                          isActive: {
                            type: "boolean",
                          },
                          profilePic: {
                            nullable: true,
                            type: "string",
                          },
                        },
                        required: [
                          "id",
                          "type",
                          "fullName",
                          "email",
                          "isActive",
                          "profilePic",
                        ],
                      },
                    },
                    metadata: {
                      type: "object",
                      properties: {
                        page: {
                          type: "number",
                        },
                        pageSize: {
                          type: "number",
                        },
                        totalCount: {
                          type: "number",
                        },
                        totalPages: {
                          type: "number",
                        },
                      },
                      required: ["page", "totalCount"],
                    },
                  },
                  required: ["items", "metadata"],
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [
          {
            in: "query",
            name: "page",
            required: false,
            schema: {
              type: "integer",
              exclusiveMinimum: 0,
            },
          },
          {
            in: "query",
            name: "pageSize",
            required: false,
            schema: {
              type: "integer",
              exclusiveMinimum: 0,
            },
          },
          {
            in: "query",
            name: "sorts",
            required: false,
            schema: {
              type: "string",
            },
          },
        ],
        summary: "List Users",
        tags: ["User"],
        security: [
          {
            "API Token": [],
          },
          {
            Cookie: [],
          },
        ],
      },
      post: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    id: {
                      type: "string",
                    },
                    type: {
                      type: "string",
                    },
                    fullName: {
                      type: "string",
                    },
                    email: {
                      type: "string",
                    },
                    isActive: {
                      type: "boolean",
                    },
                    profilePic: {
                      nullable: true,
                      type: "string",
                    },
                    roles: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          appId: {
                            type: "string",
                          },
                          roleKey: {
                            type: "string",
                          },
                        },
                        required: ["appId", "roleKey"],
                      },
                    },
                    dataResourceValues: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          dataResourceKey: {
                            type: "string",
                          },
                          value: {
                            type: "string",
                          },
                          source: {
                            type: "string",
                            example: "sync",
                            enum: ["sync", "manual"],
                          },
                        },
                        required: ["dataResourceKey", "value", "source"],
                      },
                    },
                  },
                  required: [
                    "id",
                    "type",
                    "fullName",
                    "email",
                    "isActive",
                    "profilePic",
                    "roles",
                    "dataResourceValues",
                  ],
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [],
        summary: "Create a User",
        tags: ["User"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  fullName: {
                    type: "string",
                  },
                  email: {
                    type: "string",
                  },
                  isActive: {
                    type: "boolean",
                  },
                  password: {
                    type: "string",
                  },
                  roles: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        appId: {
                          type: "string",
                        },
                        roleKey: {
                          type: "string",
                        },
                      },
                      required: ["appId", "roleKey"],
                    },
                  },
                  dataResourceValues: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        dataResourceKey: {
                          type: "string",
                        },
                        value: {
                          type: "string",
                        },
                        source: {
                          type: "string",
                          example: "sync",
                          enum: ["sync", "manual"],
                        },
                      },
                      required: ["dataResourceKey", "value", "source"],
                    },
                  },
                },
                required: [
                  "fullName",
                  "email",
                  "isActive",
                  "password",
                  "roles",
                  "dataResourceValues",
                ],
              },
            },
          },
        },
        security: [
          {
            "API Token": [],
          },
          {
            Cookie: [],
          },
        ],
      },
    },
    "/api/users/{id}": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    id: {
                      type: "string",
                    },
                    type: {
                      type: "string",
                    },
                    fullName: {
                      type: "string",
                    },
                    email: {
                      type: "string",
                    },
                    isActive: {
                      type: "boolean",
                    },
                    profilePic: {
                      nullable: true,
                      type: "string",
                    },
                    roles: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          appId: {
                            type: "string",
                          },
                          roleKey: {
                            type: "string",
                          },
                        },
                        required: ["appId", "roleKey"],
                      },
                    },
                    dataResourceValues: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          dataResourceKey: {
                            type: "string",
                          },
                          value: {
                            type: "string",
                          },
                          source: {
                            type: "string",
                            example: "sync",
                            enum: ["sync", "manual"],
                          },
                        },
                        required: ["dataResourceKey", "value", "source"],
                      },
                    },
                  },
                  required: [
                    "id",
                    "type",
                    "fullName",
                    "email",
                    "isActive",
                    "profilePic",
                    "roles",
                    "dataResourceValues",
                  ],
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],
        summary: "Get an single User",
        tags: ["User"],
        security: [
          {
            "API Token": [],
          },
          {
            Cookie: [],
          },
        ],
      },
      patch: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    id: {
                      type: "string",
                    },
                    type: {
                      type: "string",
                    },
                    fullName: {
                      type: "string",
                    },
                    email: {
                      type: "string",
                    },
                    isActive: {
                      type: "boolean",
                    },
                    profilePic: {
                      nullable: true,
                      type: "string",
                    },
                    roles: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          appId: {
                            type: "string",
                          },
                          roleKey: {
                            type: "string",
                          },
                        },
                        required: ["appId", "roleKey"],
                      },
                    },
                    dataResourceValues: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          dataResourceKey: {
                            type: "string",
                          },
                          value: {
                            type: "string",
                          },
                          source: {
                            type: "string",
                            example: "sync",
                            enum: ["sync", "manual"],
                          },
                        },
                        required: ["dataResourceKey", "value", "source"],
                      },
                    },
                  },
                  required: [
                    "id",
                    "type",
                    "fullName",
                    "email",
                    "isActive",
                    "profilePic",
                    "roles",
                    "dataResourceValues",
                  ],
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],
        summary: "Update a User",
        tags: ["User"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  fullName: {
                    type: "string",
                  },
                  isActive: {
                    type: "boolean",
                  },
                  password: {
                    type: "string",
                  },
                  roles: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        appId: {
                          type: "string",
                        },
                        roleKey: {
                          type: "string",
                        },
                      },
                      required: ["appId", "roleKey"],
                    },
                  },
                  dataResourceValues: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        dataResourceKey: {
                          type: "string",
                        },
                        value: {
                          type: "string",
                        },
                        source: {
                          type: "string",
                          example: "sync",
                          enum: ["sync", "manual"],
                        },
                      },
                      required: ["dataResourceKey", "value", "source"],
                    },
                  },
                  email: {
                    type: "string",
                    pattern:
                      "^(?!\\.)(?!.*\\.\\.)([A-Z0-9_'+\\-\\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\\-]*\\.)+[A-Z]{2,}$",
                    example: "jane.doe@example.com",
                  },
                },
                required: [],
              },
            },
          },
        },
        security: [
          {
            "API Token": [],
          },
          {
            Cookie: [],
          },
        ],
      },
      delete: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    id: {
                      type: "string",
                    },
                    type: {
                      type: "string",
                    },
                    fullName: {
                      type: "string",
                    },
                    email: {
                      type: "string",
                    },
                    isActive: {
                      type: "boolean",
                    },
                    profilePic: {
                      nullable: true,
                      type: "string",
                    },
                    roles: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          appId: {
                            type: "string",
                          },
                          roleKey: {
                            type: "string",
                          },
                        },
                        required: ["appId", "roleKey"],
                      },
                    },
                    dataResourceValues: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          dataResourceKey: {
                            type: "string",
                          },
                          value: {
                            type: "string",
                          },
                          source: {
                            type: "string",
                            example: "sync",
                            enum: ["sync", "manual"],
                          },
                        },
                        required: ["dataResourceKey", "value", "source"],
                      },
                    },
                  },
                  required: [
                    "id",
                    "type",
                    "fullName",
                    "email",
                    "isActive",
                    "profilePic",
                    "roles",
                    "dataResourceValues",
                  ],
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],
        summary: "Delete a User",
        tags: ["User"],
        security: [
          {
            "API Token": [],
          },
          {
            Cookie: [],
          },
        ],
      },
    },
    "/api/applications": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    items: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          id: {
                            type: "string",
                          },
                          name: {
                            type: "string",
                          },
                          description: {
                            type: "string",
                          },
                          icon: {
                            nullable: true,
                            type: "string",
                          },
                          clientSecret: {
                            type: "string",
                          },
                          redirectUris: {
                            type: "array",
                            items: {
                              type: "string",
                            },
                          },
                        },
                        required: [
                          "id",
                          "name",
                          "description",
                          "icon",
                          "clientSecret",
                          "redirectUris",
                        ],
                      },
                    },
                    metadata: {
                      type: "object",
                      properties: {
                        page: {
                          type: "number",
                        },
                        pageSize: {
                          type: "number",
                        },
                        totalCount: {
                          type: "number",
                        },
                        totalPages: {
                          type: "number",
                        },
                      },
                      required: ["page", "totalCount"],
                    },
                  },
                  required: ["items", "metadata"],
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [
          {
            in: "query",
            name: "page",
            required: false,
            schema: {
              type: "integer",
              exclusiveMinimum: 0,
            },
          },
          {
            in: "query",
            name: "pageSize",
            required: false,
            schema: {
              type: "integer",
              exclusiveMinimum: 0,
            },
          },
          {
            in: "query",
            name: "sorts",
            required: false,
            schema: {
              type: "string",
            },
          },
        ],
        summary: "List Applications",
        tags: ["Application"],
        security: [
          {
            "API Token": [],
          },
          {
            Cookie: [],
          },
        ],
      },
      post: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    id: {
                      type: "string",
                    },
                    name: {
                      type: "string",
                    },
                    description: {
                      type: "string",
                    },
                    icon: {
                      nullable: true,
                      type: "string",
                    },
                    clientSecret: {
                      type: "string",
                    },
                    redirectUris: {
                      type: "array",
                      items: {
                        type: "string",
                      },
                    },
                    roles: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          key: {
                            type: "string",
                          },
                          description: {
                            type: "string",
                          },
                          permissions: {
                            type: "array",
                            items: {
                              type: "string",
                            },
                          },
                        },
                        required: ["key", "description", "permissions"],
                      },
                    },
                    permissions: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          key: {
                            type: "string",
                          },
                          description: {
                            type: "string",
                          },
                          exclusive: {
                            type: "boolean",
                          },
                          children: {
                            type: "array",
                            items: {
                              description:
                                "ZodLazy is not supported by the schema generator",
                            },
                          },
                        },
                        required: ["key", "description", "exclusive"],
                      },
                    },
                  },
                  required: [
                    "id",
                    "name",
                    "description",
                    "icon",
                    "clientSecret",
                    "redirectUris",
                    "roles",
                    "permissions",
                  ],
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [],
        summary: "Create an Application",
        tags: ["Application"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  id: {
                    type: "string",
                    minLength: 1,
                  },
                  name: {
                    type: "string",
                  },
                  description: {
                    type: "string",
                  },
                  icon: {
                    nullable: true,
                    type: "string",
                  },
                  redirectUris: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                  },
                  roles: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        key: {
                          type: "string",
                        },
                        description: {
                          type: "string",
                        },
                        permissions: {
                          type: "array",
                          items: {
                            type: "string",
                          },
                        },
                      },
                      required: ["key", "description", "permissions"],
                    },
                  },
                  permissions: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        key: {
                          type: "string",
                        },
                        description: {
                          type: "string",
                        },
                        exclusive: {
                          type: "boolean",
                        },
                        children: {
                          type: "array",
                          items: {
                            description:
                              "ZodLazy is not supported by the schema generator",
                          },
                        },
                      },
                      required: ["key", "description", "exclusive"],
                    },
                  },
                },
                required: [
                  "id",
                  "name",
                  "description",
                  "icon",
                  "redirectUris",
                  "roles",
                  "permissions",
                ],
              },
            },
          },
        },
        security: [
          {
            "API Token": [],
          },
          {
            Cookie: [],
          },
        ],
      },
    },
    "/api/my-applications": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    items: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          id: {
                            type: "string",
                          },
                          name: {
                            type: "string",
                          },
                          description: {
                            type: "string",
                          },
                          icon: {
                            nullable: true,
                            type: "string",
                          },
                          redirectUris: {
                            type: "array",
                            items: {
                              type: "string",
                            },
                          },
                        },
                        required: [
                          "id",
                          "name",
                          "description",
                          "icon",
                          "redirectUris",
                        ],
                      },
                    },
                    metadata: {
                      type: "object",
                      properties: {
                        page: {
                          type: "number",
                        },
                        pageSize: {
                          type: "number",
                        },
                        totalCount: {
                          type: "number",
                        },
                        totalPages: {
                          type: "number",
                        },
                      },
                      required: ["page", "totalCount"],
                    },
                  },
                  required: ["items", "metadata"],
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [
          {
            in: "query",
            name: "page",
            required: false,
            schema: {
              type: "integer",
              exclusiveMinimum: 0,
            },
          },
          {
            in: "query",
            name: "pageSize",
            required: false,
            schema: {
              type: "integer",
              exclusiveMinimum: 0,
            },
          },
          {
            in: "query",
            name: "sorts",
            required: false,
            schema: {
              type: "string",
            },
          },
        ],
        summary: "List all Applications the user has access to",
        tags: ["Application"],
        security: [
          {
            "API Token": [],
          },
          {
            Cookie: [],
          },
        ],
      },
    },
    "/api/applications/options": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      label: {
                        type: "string",
                      },
                      value: {
                        type: "string",
                      },
                    },
                    required: ["label", "value"],
                  },
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [],
        summary: "List Application options",
        tags: ["Application"],
        security: [
          {
            "API Token": [],
          },
          {
            Cookie: [],
          },
        ],
      },
    },
    "/api/applications/{id}": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    id: {
                      type: "string",
                    },
                    name: {
                      type: "string",
                    },
                    description: {
                      type: "string",
                    },
                    icon: {
                      nullable: true,
                      type: "string",
                    },
                    clientSecret: {
                      type: "string",
                    },
                    redirectUris: {
                      type: "array",
                      items: {
                        type: "string",
                      },
                    },
                    roles: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          key: {
                            type: "string",
                          },
                          description: {
                            type: "string",
                          },
                          permissions: {
                            type: "array",
                            items: {
                              type: "string",
                            },
                          },
                        },
                        required: ["key", "description", "permissions"],
                      },
                    },
                    permissions: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          key: {
                            type: "string",
                          },
                          description: {
                            type: "string",
                          },
                          exclusive: {
                            type: "boolean",
                          },
                          children: {
                            type: "array",
                            items: {
                              description:
                                "ZodLazy is not supported by the schema generator",
                            },
                          },
                        },
                        required: ["key", "description", "exclusive"],
                      },
                    },
                  },
                  required: [
                    "id",
                    "name",
                    "description",
                    "icon",
                    "clientSecret",
                    "redirectUris",
                    "roles",
                    "permissions",
                  ],
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],
        summary: "Get a single Application",
        tags: ["Application"],
        security: [
          {
            "API Token": [],
          },
          {
            Cookie: [],
          },
        ],
      },
      patch: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    id: {
                      type: "string",
                    },
                    name: {
                      type: "string",
                    },
                    description: {
                      type: "string",
                    },
                    icon: {
                      nullable: true,
                      type: "string",
                    },
                    clientSecret: {
                      type: "string",
                    },
                    redirectUris: {
                      type: "array",
                      items: {
                        type: "string",
                      },
                    },
                    roles: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          key: {
                            type: "string",
                          },
                          description: {
                            type: "string",
                          },
                          permissions: {
                            type: "array",
                            items: {
                              type: "string",
                            },
                          },
                        },
                        required: ["key", "description", "permissions"],
                      },
                    },
                    permissions: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          key: {
                            type: "string",
                          },
                          description: {
                            type: "string",
                          },
                          exclusive: {
                            type: "boolean",
                          },
                          children: {
                            type: "array",
                            items: {
                              description:
                                "ZodLazy is not supported by the schema generator",
                            },
                          },
                        },
                        required: ["key", "description", "exclusive"],
                      },
                    },
                  },
                  required: [
                    "id",
                    "name",
                    "description",
                    "icon",
                    "clientSecret",
                    "redirectUris",
                    "roles",
                    "permissions",
                  ],
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],
        summary: "Update an Application",
        tags: ["Application"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  name: {
                    type: "string",
                  },
                  description: {
                    type: "string",
                  },
                  icon: {
                    nullable: true,
                    type: "string",
                  },
                  redirectUris: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                  },
                  roles: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        key: {
                          type: "string",
                        },
                        description: {
                          type: "string",
                        },
                        permissions: {
                          type: "array",
                          items: {
                            type: "string",
                          },
                        },
                      },
                      required: ["key", "description", "permissions"],
                    },
                  },
                  permissions: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        key: {
                          type: "string",
                        },
                        description: {
                          type: "string",
                        },
                        exclusive: {
                          type: "boolean",
                        },
                        children: {
                          type: "array",
                          items: {
                            description:
                              "ZodLazy is not supported by the schema generator",
                          },
                        },
                      },
                      required: ["key", "description", "exclusive"],
                    },
                  },
                  regenerateSecret: {
                    type: "boolean",
                  },
                },
                required: [],
              },
            },
          },
        },
        security: [
          {
            "API Token": [],
          },
          {
            Cookie: [],
          },
        ],
      },
      delete: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    id: {
                      type: "string",
                    },
                    name: {
                      type: "string",
                    },
                    description: {
                      type: "string",
                    },
                    icon: {
                      nullable: true,
                      type: "string",
                    },
                    clientSecret: {
                      type: "string",
                    },
                    redirectUris: {
                      type: "array",
                      items: {
                        type: "string",
                      },
                    },
                    roles: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          key: {
                            type: "string",
                          },
                          description: {
                            type: "string",
                          },
                          permissions: {
                            type: "array",
                            items: {
                              type: "string",
                            },
                          },
                        },
                        required: ["key", "description", "permissions"],
                      },
                    },
                    permissions: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          key: {
                            type: "string",
                          },
                          description: {
                            type: "string",
                          },
                          exclusive: {
                            type: "boolean",
                          },
                          children: {
                            type: "array",
                            items: {
                              description:
                                "ZodLazy is not supported by the schema generator",
                            },
                          },
                        },
                        required: ["key", "description", "exclusive"],
                      },
                    },
                  },
                  required: [
                    "id",
                    "name",
                    "description",
                    "icon",
                    "clientSecret",
                    "redirectUris",
                    "roles",
                    "permissions",
                  ],
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],
        summary: "Delete an Application",
        tags: ["Application"],
        security: [
          {
            "API Token": [],
          },
          {
            Cookie: [],
          },
        ],
      },
    },
    "/api/data-resources": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    items: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          key: {
                            type: "string",
                          },
                          name: {
                            type: "string",
                          },
                          description: {
                            type: "string",
                          },
                          url: {
                            type: "string",
                          },
                          global: {
                            type: "boolean",
                          },
                          resourceAppId: {
                            type: "string",
                          },
                          appIds: {
                            type: "array",
                            items: {
                              type: "string",
                            },
                          },
                        },
                        required: [
                          "key",
                          "name",
                          "description",
                          "url",
                          "global",
                          "resourceAppId",
                          "appIds",
                        ],
                      },
                    },
                    metadata: {
                      type: "object",
                      properties: {
                        page: {
                          type: "number",
                        },
                        pageSize: {
                          type: "number",
                        },
                        totalCount: {
                          type: "number",
                        },
                        totalPages: {
                          type: "number",
                        },
                      },
                      required: ["page", "totalCount"],
                    },
                  },
                  required: ["items", "metadata"],
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [
          {
            in: "query",
            name: "page",
            required: false,
            schema: {
              type: "integer",
              exclusiveMinimum: 0,
            },
          },
          {
            in: "query",
            name: "pageSize",
            required: false,
            schema: {
              type: "integer",
              exclusiveMinimum: 0,
            },
          },
          {
            in: "query",
            name: "sorts",
            required: false,
            schema: {
              type: "string",
            },
          },
        ],
        summary: "List Data Resources",
        tags: ["Data Resource"],
        security: [
          {
            "API Token": [],
          },
          {
            Cookie: [],
          },
        ],
      },
      post: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    key: {
                      type: "string",
                    },
                    name: {
                      type: "string",
                    },
                    description: {
                      type: "string",
                    },
                    url: {
                      type: "string",
                    },
                    global: {
                      type: "boolean",
                    },
                    resourceAppId: {
                      type: "string",
                    },
                    appIds: {
                      type: "array",
                      items: {
                        type: "string",
                      },
                    },
                  },
                  required: [
                    "key",
                    "name",
                    "description",
                    "url",
                    "global",
                    "resourceAppId",
                    "appIds",
                  ],
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [],
        summary: "Create a Data Resource",
        tags: ["Data Resource"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  key: {
                    type: "string",
                  },
                  name: {
                    type: "string",
                  },
                  description: {
                    type: "string",
                  },
                  url: {
                    type: "string",
                  },
                  global: {
                    type: "boolean",
                  },
                  resourceAppId: {
                    type: "string",
                  },
                  appIds: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                  },
                },
                required: [
                  "key",
                  "name",
                  "description",
                  "url",
                  "global",
                  "resourceAppId",
                  "appIds",
                ],
              },
            },
          },
        },
        security: [
          {
            "API Token": [],
          },
          {
            Cookie: [],
          },
        ],
      },
    },
    "/api/data-resources/{key}": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    key: {
                      type: "string",
                    },
                    name: {
                      type: "string",
                    },
                    description: {
                      type: "string",
                    },
                    url: {
                      type: "string",
                    },
                    global: {
                      type: "boolean",
                    },
                    resourceAppId: {
                      type: "string",
                    },
                    appIds: {
                      type: "array",
                      items: {
                        type: "string",
                      },
                    },
                  },
                  required: [
                    "key",
                    "name",
                    "description",
                    "url",
                    "global",
                    "resourceAppId",
                    "appIds",
                  ],
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [
          {
            in: "path",
            name: "key",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],
        summary: "Get a single Data Resource",
        tags: ["Data Resource"],
        security: [
          {
            "API Token": [],
          },
          {
            Cookie: [],
          },
        ],
      },
      patch: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    key: {
                      type: "string",
                    },
                    name: {
                      type: "string",
                    },
                    description: {
                      type: "string",
                    },
                    url: {
                      type: "string",
                    },
                    global: {
                      type: "boolean",
                    },
                    resourceAppId: {
                      type: "string",
                    },
                    appIds: {
                      type: "array",
                      items: {
                        type: "string",
                      },
                    },
                  },
                  required: [
                    "key",
                    "name",
                    "description",
                    "url",
                    "global",
                    "resourceAppId",
                    "appIds",
                  ],
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [
          {
            in: "path",
            name: "key",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],
        summary: "Update a Data Resource",
        tags: ["Data Resource"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  name: {
                    type: "string",
                  },
                  description: {
                    type: "string",
                  },
                  url: {
                    type: "string",
                  },
                  global: {
                    type: "boolean",
                  },
                  resourceAppId: {
                    type: "string",
                  },
                  appIds: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                  },
                },
                required: [],
              },
            },
          },
        },
        security: [
          {
            "API Token": [],
          },
          {
            Cookie: [],
          },
        ],
      },
      delete: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    key: {
                      type: "string",
                    },
                    name: {
                      type: "string",
                    },
                    description: {
                      type: "string",
                    },
                    url: {
                      type: "string",
                    },
                    global: {
                      type: "boolean",
                    },
                    resourceAppId: {
                      type: "string",
                    },
                    appIds: {
                      type: "array",
                      items: {
                        type: "string",
                      },
                    },
                  },
                  required: [
                    "key",
                    "name",
                    "description",
                    "url",
                    "global",
                    "resourceAppId",
                    "appIds",
                  ],
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [
          {
            in: "path",
            name: "key",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],
        summary: "Delete a Data Resource",
        tags: ["Data Resource"],
        security: [
          {
            "API Token": [],
          },
          {
            Cookie: [],
          },
        ],
      },
    },
    "/api/data-resources/{key}/values": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      value: {
                        type: "string",
                      },
                      label: {
                        type: "string",
                      },
                    },
                    required: ["value", "label"],
                  },
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [
          {
            in: "path",
            name: "key",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],
        summary: "Get value options for a Data Resource",
        tags: ["Data Resource"],
        security: [
          {
            "API Token": [],
          },
          {
            Cookie: [],
          },
        ],
      },
    },
    "/api/application-accesses": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    items: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          principalAppId: {
                            type: "string",
                          },
                          resourceAppId: {
                            type: "string",
                          },
                          role: {
                            type: "string",
                          },
                        },
                        required: ["principalAppId", "resourceAppId", "role"],
                      },
                    },
                    metadata: {
                      type: "object",
                      properties: {
                        page: {
                          type: "number",
                        },
                        pageSize: {
                          type: "number",
                        },
                        totalCount: {
                          type: "number",
                        },
                        totalPages: {
                          type: "number",
                        },
                      },
                      required: ["page", "totalCount"],
                    },
                  },
                  required: ["items", "metadata"],
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [
          {
            in: "query",
            name: "page",
            required: false,
            schema: {
              type: "integer",
              exclusiveMinimum: 0,
            },
          },
          {
            in: "query",
            name: "pageSize",
            required: false,
            schema: {
              type: "integer",
              exclusiveMinimum: 0,
            },
          },
          {
            in: "query",
            name: "sorts",
            required: false,
            schema: {
              type: "string",
            },
          },
        ],
        summary: "List Application Access",
        tags: ["Application Access"],
        security: [
          {
            "API Token": [],
          },
          {
            Cookie: [],
          },
        ],
      },
      post: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    principalAppId: {
                      type: "string",
                    },
                    resourceAppId: {
                      type: "string",
                    },
                    role: {
                      type: "string",
                    },
                  },
                  required: ["principalAppId", "resourceAppId", "role"],
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [],
        summary: "Create a Applica",
        tags: ["Application Access"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  principalAppId: {
                    type: "string",
                  },
                  resourceAppId: {
                    type: "string",
                  },
                  role: {
                    type: "string",
                  },
                },
                required: ["principalAppId", "resourceAppId", "role"],
              },
            },
          },
        },
        security: [
          {
            "API Token": [],
          },
          {
            Cookie: [],
          },
        ],
      },
    },
    "/api/application-accesses/{principalAppId}/{resourceAppId}": {
      get: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    principalAppId: {
                      type: "string",
                    },
                    resourceAppId: {
                      type: "string",
                    },
                    role: {
                      type: "string",
                    },
                  },
                  required: ["principalAppId", "resourceAppId", "role"],
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [
          {
            in: "path",
            name: "principalAppId",
            required: true,
            schema: {
              type: "string",
            },
          },
          {
            in: "path",
            name: "resourceAppId",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],
        summary: "Get a single Application Access",
        tags: ["Application Access"],
        security: [
          {
            "API Token": [],
          },
          {
            Cookie: [],
          },
        ],
      },
      patch: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    principalAppId: {
                      type: "string",
                    },
                    resourceAppId: {
                      type: "string",
                    },
                    role: {
                      type: "string",
                    },
                  },
                  required: ["principalAppId", "resourceAppId", "role"],
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [
          {
            in: "path",
            name: "principalAppId",
            required: true,
            schema: {
              type: "string",
            },
          },
          {
            in: "path",
            name: "resourceAppId",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],
        summary: "Update a Application Access",
        tags: ["Application Access"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  role: {
                    type: "string",
                  },
                },
                required: [],
              },
            },
          },
        },
        security: [
          {
            "API Token": [],
          },
          {
            Cookie: [],
          },
        ],
      },
    },
    "/api/application-accesses/{key}": {
      delete: {
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    principalAppId: {
                      type: "string",
                    },
                    resourceAppId: {
                      type: "string",
                    },
                    role: {
                      type: "string",
                    },
                  },
                  required: ["principalAppId", "resourceAppId", "role"],
                },
              },
            },
            description: "Success",
          },
        },
        parameters: [
          {
            in: "path",
            name: "principalAppId",
            required: true,
            schema: {
              type: "string",
            },
          },
          {
            in: "path",
            name: "resourceAppId",
            required: true,
            schema: {
              type: "string",
            },
          },
        ],
        summary: "Delete a Applica",
        tags: ["Application Access"],
        security: [
          {
            "API Token": [],
          },
          {
            Cookie: [],
          },
        ],
      },
    },
  },
};
