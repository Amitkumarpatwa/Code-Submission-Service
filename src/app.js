const fastifyPlugin = require('fastify-plugin');
const servicePlugin = require('./services/servicePlugin');
/**
 * 
 * @param {Fastify object} fastify 
 * @param {*} options 
 */
async function app(fastify, options) {
     fastify.register(require('@fastify/cors'));

     fastify.register(servicePlugin);

     //registering routes
     fastify.register(require('./routes/testRoutes'),{prefix:'/test'});
} 

module.exports = fastifyPlugin(app);