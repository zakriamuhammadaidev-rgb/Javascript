// Create an object called "person" with name, age, and city
// Write a function that prints "Hi, I'm [name], I'm [age] and I live in [city]"
function prints(p){
    console.log('Hi i am ' + p.name ,'i am ' + p.age ,'from ' + p.city)
}
var person = {
    name : 'XYZ',
    age : 10,
    city : 'Mardan'
}
prints(person)