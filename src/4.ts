class Key {
 constructor(private s = Math.random()) {}
 getSignature() { return this.s; }
}

class Person {
 constructor(private k: Key) {}
 getKey() { return this.k; }
}

abstract class House {
 protected door = false;
 protected tenants: Person[] = [];
 constructor(protected key: Key) {}
 comeIn(p: Person) {
   if (!this.door) return console.log('The door is closed.');
   this.tenants.push(p);
   console.log('Person entered the house.');
 }
 abstract openDoor(key: Key): void;
}

class MyHouse extends House {
 openDoor(k: Key) {
   this.door = k.getSignature() === this.key.getSignature();
   console.log(this.door ? 'The door is open!' : 'Wrong key.');
 }
}

const key = new Key();
const house = new MyHouse(key);
const person = new Person(key);

house.openDoor(person.getKey());
house.comeIn(person);

export {};
