import jwt from 'jsonwebtoken';
const {verify}=jwt;

//Create token verification middleware
export function verifyToken(req,res,next){
    //read token in respose cookie (to check if the token is present we need to install a cookie-parser module)
    const encodedToken=req.cookies.token;
    //if token not found
    if(encodedToken===undefined){
        res.status(401).json({message:"Unauthorized"})
    }
    else{
        //if token found,verify it so we have to use the verify () method from jwt and it throws errors if the token is not verified
        try{
            //forward req to next
            const decodedToken=verify(encodedToken,"abcdef");
            req.user=decodedToken;
            next();
        }catch(err){
            res.status(401).json({message:"invalid token, please login again"})
        }
    }
}