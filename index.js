const express = require("express");

const app = express();

app.use(express.json()); /*Con esta linea permite utilizar el json*/

const users=[];

app.get("/hello",(require,respoonse)=>{
    /* el método ".get( )" nos sirve para mandar información del servidor al cliente */
    /* El "response" nos sirve para poder mandar la información al usuario de acuerdo a lo que pidio*/
    /* El "require" nos sirve para poder recibir los parametros */
    respoonse.send("Hello Mundo 3");
});

app.post('/user',(request,response) =>{
    users.push(request.body); 
// Lo que mande del archivo JSON lo recibe el request y selecciona todo y lo pone en el array
    response.send("Usuario agregado existosamente") //Manda al usuario que se agrego de manera correcta
})

app.get("/users",(resquest,response)=>{
    response.send(users) //mandamos al usuario el array
})


app.delete("/users/:id",(request,response)=>{

    const id = request.params.id; // Guardo el id de la url 
    const user = users.find((user)=> user.id == id); // Encuentra el id del usuario y lo guarda en user
    users.splice(users.indexOf(user),1); // Recorta el lugar en donde esta y no mas toma una posición
    response.send("Usuario Eliminado")

})

app.put("/user/:id",(request,response)=>{
    const id = request.params.id;
    const user = users.find((user) => user.id == id );
    const newPassword = request.body.password;

    user.pwd = newPassword;

    response.send("Usuario Actualizado");

})

app.listen(3000,()=>{
    /* el 3,000 es el puerto que esta el servidor*/
    /* El listen ejecu */
    console.log("Example of the port"+3000)
})