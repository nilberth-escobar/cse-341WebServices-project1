const swaggerAutogen = require('swagger-autogen')();

const doc = {
    info: {
        title: 'Users/contacts API',
        description: 'API for managing contact information',
    },
    host: 'cse-341webservices-project1.onrender.com',
    schemes: ['https'], 
};

const outputFile = './swagger.json';
const endpointsFiles = ['./routes/index.js'];

swaggerAutogen(outputFile, endpointsFiles, doc);