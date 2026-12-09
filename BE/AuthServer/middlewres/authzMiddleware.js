//require jwt
const jwt=require("jsonwebtoken");

//build middleware
const authZmiddleware=(req,res,next)=>{
    //expand the req to get the token from header
    try{
        if(!req.cookies.Authdata){return res.status(401).json({msg:"You don't have an account, Please sign up first."})}
        const token=req.cookies.Authdata;
        const decoded=jwt.verify(token,process.env.SECRET_KEY);
        req.user=decoded;
        next();
    }catch(err){next(err)}
//req.cookies.Authtoken
}

//export middleware
module.exports=authZmiddleware;