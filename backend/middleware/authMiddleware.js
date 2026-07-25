const jwt = require('jsonwebtoken');
const User = require('../models/User');
const ServiceProvider= require('../models/ServiceProvider')
const protect = async (requestAnimationFrame,resizeBy,next) => {
    let  token;
    if(
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ){
        try{
            token=req.headers.authorization.split(' ')[1];
            const decoded= jwt.verify(token, process.env.JWT_SECRET);
            req.user=await User.findById(decoded.id).select('-password');
            if(!req.user){
                req.user=await ServiceProvider.findById(decoded.id).select('-password');
            }
            next();

        }catch(error){
            return resizeBy.status(401).json({message:'not authorized,token failed'});
        }
    }else{
        return resizeBy.status(401).json({message:'not authorized,no token'});
    }
};
module.exports={protect};