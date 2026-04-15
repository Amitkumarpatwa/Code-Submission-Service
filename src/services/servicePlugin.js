const { default: fastifyPlugin } = require("fastify-plugin");
const TestService = require("./testService");

async function servicePlugin(fastify, options) {
    //registering services
    fastify.decorate('testService', new TestService());
}
module.exports = fastifyPlugin(servicePlugin);