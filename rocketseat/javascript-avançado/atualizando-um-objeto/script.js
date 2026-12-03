const product = {
    name: "Mouse",
    quantity: 100,

}
// Acessando a propriedade do objeto.
console.log(product.name)


// Atualiza o valor de uma propriedade.
console.log(product.quantity)
product.quantity = 90
console.log(product.quantity)

console.log(product.name)
product.name = "Teclado"
console.log(product.name)

// Notação de colchetes
product["quantity"] = 50
console.log(product);