// parameter type annotation --- annotation is stating the data type
function add(a:number ,b:number){
    return a + b
}
let sum1= add(23,10.2)
console.log(sum1)

// parameter type annotation with function return type  ---the number before the curly braces is the return type.It show the type to be returned
function add_values(a:number ,b:number) : number{  
    return a + b
}

// void functions -- they don't return a value
function greeting(name : string) :void{
    console.log("hello" ,name)
}
greeting("binti")
