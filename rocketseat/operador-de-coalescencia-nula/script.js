/*
 OPERADOR DE COALESCÊNCIA NULA (??)
 Operador logico que retorna o seu operando do lado direito quando o seu operador do lado 
 esquerdo é null ou undefined. Caso contrário, 
 ele retorna o seu operador do lado esquerdo. 
 */

 let content = null
 console.log(content ?? "Conteúdo padrão")

 const user = {
    name: "thiago",
    picture: undefined
 }

 console.log(user.picture ?? "default.png")