import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {
    try {
        const token = req.cookies?.token; /* req.cookies undefined ho, toh application crash nahi karegi. */
        if(!token) {
            return res.status(401).json({
                success: false,
                message: 'Access denied, please login first',
            });
        }

        const decoded = jwt.verify(token,process.env.JWT_SECRET); /* Verifying JWT token */

        req.user = decoded; /* store decoded user info in req */

        next();
    }catch(err){
        return res.status(401).json({
            success: false,
            message: 'Invalid or expired token',
        });
    }
};

export default authMiddleware;