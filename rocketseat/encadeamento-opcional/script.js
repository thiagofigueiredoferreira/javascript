/*
  OPTIONAL CHAINING (?.) - encadeamento opcioanl
  Se a propriedade ou função chamada é nullish
  (null or undefined), a expressão retorna
  undefined em vez de gerar um erro.

  Útil ao explorar o conteúdo de um objeto
  quando não existe garantia da existência de
  determinadas propriedades obrigatórias.
  */

  const user = {
    // id: 1,
    // name: "Thiago",
    // address:{
    //   street: "Avenida",
    //   city: "São Paulo",
    //   geo: {
    //     latitude: 47.8080,
    //     longitude: 54.0098,
    //   },
    // },
    message: function (){
      console.log(`$Olá, ${this.name}!`)
    },
  }

  console.log(user?.address)
  console.log(user?.address?.street)

  user.message?.()