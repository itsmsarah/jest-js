export function Sum(x,y){
  return x+y
}

export function Subtract(a,b){
    return a-b
}

export function IsEven(number){
    return number % 2 ===0
    //resto da divisão para ver se é par
}

export function Divide(a,b){
    if(b==0){
        throw new Error("Não pode ser zero")
    }
    return a / b
}
