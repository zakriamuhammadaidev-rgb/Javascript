function divide(a,b){
    if(b==0){
        throw new Error("Division by zero is not allowd ")
    }
    return a/b
}
try{
    console.log(divide(5,0))
} catch (error){
    console.log(error.message)
}