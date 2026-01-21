// function Book(title,author,pagesNum,read){
//     if (!new.target) {
//     throw Error("You must use the 'new' operator to call the constructor");
//   }
//   this.title = title
//   this.author =author
//   this.pagesNum = pagesNum
//   this.read = read
//   this.info = function(){
//     return title + " by " + author + ", " + pagesNum + "," + read
//   }
// }

// firstBook = new Book("Anna frank","Galileo","600","not read yet")

// console.log(firstBook.info())


// function Hero (name,level){
//     this.name = name
//     this.level = level
// }
// Hero.prototype.greet = function(){
//     return `${this.name} says hello!`
// }


// function Warrior(name,level,weapon){
//     Hero.call(this,name,level)
//     this.weapon = weapon
// }
// function Healer(name,level,spell){
//     Hero.call(this,name,level)
//     this.spell = spell
// }

// Warrior.prototype.attack = function(){
//     return `${this.name} attacks with ${this.weapon}`
// }


// Object.setPrototypeOf(Warrior.prototype, Hero.prototype)
// Object.setPrototypeOf(Healer.prototype,Hero.prototype)
// Healer.prototype.heal = function(){
//     return `${this.name} casts ${this.spell}`
// }

// hero1 = new Warrior("Tomas",1,"axe")
// hero2 = new Healer("Tino",5,"Paja a su perro")



// let head = {
 
//   glasses: 1


// };

// let table = {
//     __proto__: head,
//     pen: 3
// };

// let bed = {
//     __proto__:table,
//   sheet: 1,
//   pillow: 2
// };

// let pockets = {
//     __proto__:bed,
//   money: 2000
// };
// console.log(pockets.pen)