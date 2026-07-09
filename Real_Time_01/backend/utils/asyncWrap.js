// Express doesn't automatically catch errors thrown inside "async" route
// handlers. Wrapping every controller with this forwards any rejected
// promise to errorHandler.js instead of hanging or crashing the server.
function asyncWrap(fn) {
  return function (req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

module.exports = asyncWrap;
