const swaggerJSDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API Gestion Bibliothèque",
      version: "1.0.0",
      description: "Documentation API pour la gestion de la bibliothèque",
    },
    servers: [
      {
        url: "http://localhost:2000", // ton URL backend
      },
    ],
  },
  apis: ["./routes/*.js"], // chemins où Swagger va chercher les commentaires @swagger
};

const swaggerSpec = swaggerJSDoc(options);

const setupSwagger = (app) => {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
};

module.exports = setupSwagger;
