const tokenService = require('../service/token-service.js');

module.exports = function (req, res, next) {
    try {
        const authorizationHeader = req.headers.authorization;
        const accessToken = authorizationHeader && authorizationHeader.split(' ')[1];
        if (accessToken) {
            const userData = tokenService.validateAccessToken(accessToken);
            if (userData) {
                req.user = userData;
            }
        }
    } catch (e) {
        // токен невалиден — просто идём дальше как гость
    }
    next();
};