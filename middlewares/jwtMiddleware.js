const jwt = require("jsonwebtoken");

const jwtMiddleware = ((req, res, next) =>{
    console.log(`inside jwt middleware`);
    const token = req.headers.authorization.split(" ")[1];
    console.log('Token :', token)
    try {
        const jwtResponse= jwt.verify(token, process.env.jwtsecretkey)
        console.log('jwt response :', jwtResponse)
        req.payload = jwtResponse.userMail
        req.role = jwtResponse.role
        next();
    } catch (error) {
        res.status(401).json('invalid token', error)
    }
})

module.exports = jwtMiddleware;