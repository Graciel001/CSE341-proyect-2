require('dotenv').config();
const uri = process.env.MONGODB_URI;
console.log("ENV:", uri);
const express = require('express');
const cors = require('cors');
const mongodb = require('./data/database');
const swaggerUi = require('swagger-ui-express');
const swaggerFile = require('./swagger-output.json');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerFile));

// Routes
app.use('/', require('./routes'));

mongodb.initDb((err) => {
  if (err) {
    console.error('Database init failed', err);
  } else {
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  }
});
