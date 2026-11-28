import jwt from 'jsonwebtoken';



export const Token = (userId, role) => {

    const payload = { userId, role };


    const token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: "7d"

    })
    return token;
};



