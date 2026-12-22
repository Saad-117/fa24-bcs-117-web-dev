// Custom middleware #1: a request logger (Lecture 21).
// A middleware gets (req, res, next). It does its job, then calls next()
// to pass the request to the next middleware / route. Without next() the request would hang.
function logger(req, res, next) {
    console.log(new Date().toISOString() + "  " + req.method + "  " + req.url);
    next();
}

module.exports = logger;
