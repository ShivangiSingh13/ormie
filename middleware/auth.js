import jwt from "jsonwebtoken";

export default function auth(req,res,next){
  const token = req.headers.authorization;
  if(!token) return res.status(401).json("No token");

  const decoded = jwt.verify(token,"secret");
  req.user = decoded;
  next();
}