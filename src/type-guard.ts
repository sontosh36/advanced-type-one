// typeof | in operator | instanceof operator
// typeof operator
function displayType(value: string | number) {
    if(typeof value === 'string') {
        console.log(`String value: ${value.toLowerCase()}`);
    } else {
        console.log(`Number value: ${value.toFixed(3)}`);
    }
}
displayType("hey! TypeScript");
displayType(56.08770636);

// in operator
type Person = {
    go: () => void;
}
type Robot = {
    jump: () => void;
}
const move = (entity: Person | Robot) => {
    if('go' in entity) {
        entity.go();
    } else {
        entity.jump();
    }
}
const person: Person = {
    go: () => console.log("Person is going..."),
}
move(person);

// instanceof operator
class Dog {
    bark() {
        console.log("Woof! Woof!");
    }
}
class Cat {
    meow() {
        console.log("Meow! Meow!");
    }
}
function makeSound(animal: Dog | Cat) {
    if(animal instanceof Dog) {
        animal.bark();
    }else {
        animal.meow();
    }
}

const dog = new Dog();
const cat = new Cat();
makeSound(dog);