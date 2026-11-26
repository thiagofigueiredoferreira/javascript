/*
    OBJETOS
    - Uma coleção de dados e/ou funcionalidades;
    - Podem tre propriedades e métodos;
*/

// Criando um objeto vazio.
const obj = {} // começo e vim de um objeto
console.log(obj) //Está vazio.
console.log(typeof obj)

// Criando um objeto com propriedades e métodos 
const user = {
    // Para Atribuir o valor dentro do objeto, usamos : dois pontos.
    gmail: "thiago@gmail.com",
    age: 18,
    name: {
        firstName : "Thiago",
        surname: "Figueiredo",
    },
    address: {
        street: "Rua X",
        number: 23,
        city: "São paulo",
        postal_code:"12345-098"
    },
    message : function(){
        console.log("OI Thiago")
    }
}

            // Acessando propriedades e métodos usando a notção de ponto.

    console.log(user.gmail)

    // Acessando propriedades de objetos.

    console.log(user.name.firstName)
 
    // Executa o método do objeto

    user.message()

    // Notação de conchetes.
    console.log(user["gmail"])
    console.log(user["name"]["firstName"])
    user["message"] ()