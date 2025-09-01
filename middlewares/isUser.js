import jwt from 'jsonwebtoken';
export const isUser = (req, res,next) => {

    const { authorization } = req.headers;
   console.log("en isUser ",typeof authorization,authorization)
    if (!authorization) {
            throw new Error("Falta cabeceira de autorización", 401);
    }



    
    let datoEnviadoEnErro = {resposta:"Usuario o contraseña incorrectos"}

    const desencriptoUser = jwt.verify(authorization,process.env.SEGREDO);

    console.log("desencriptoUser ",desencriptoUser)
    const {usuario, email} = desencriptoUser;

    let condicionUsuarioCorrecto = usuario == 'fernando' && email == 'fernando@fernando.com';

    if(condicionUsuarioCorrecto){       
        next()
    }else if(usuario === null || email === null || email === undefined || usuario === undefined){
        //throw new Error("Usuario o contraseña incorrectos", 403);
        res.send(datoEnviadoEnErro); 
    }
     
}