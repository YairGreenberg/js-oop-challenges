class BankAccount {
  constructor(owner, balance) {
    (this.owner = owner), (this.balance = balance);
  }
  deposit(amount) {
    this.balance += amount
  }
  withdraw(amount) {
    if(this.balance - amount < 0){
        console.log('withdraw(amount) — throws error if insufficient funds (unless overdraft is allowed)');       
    }else{
        this.balance -= amount 
        console.log("Deposited successfully");
    }
  }
}
class Bank {
  constructor() {
    this.listAccount = [];
  }
  addAccount(account){
    this.listAccount.push(account)
  }
  transfer(fromName, toName, amount) {
    for(let name of this.listAccount){
        if(name.owner=== fromName){
            if(name.balance - amount<0){
                console.error("no enrhu money")
            }else{
                name.balance -= amount
                for(let name of this.listAccount){
                    if(name.owner === toName){
                        name.balance += amount
                        console.log("Deposited successfully");

                    }
                }
            }
            
        }
    }
  }
  showBalances() {
    for( let name of this.listAccount){
        console.log(`${name.owner} = ${name.balance}`);
        
    }
  }
}


const myBank = new Bank();
const p1 = new BankAccount("or",100000)
const p2 = new BankAccount("yair",10412)

myBank.addAccount(p1)
myBank.addAccount(p2)

p1.deposit(200)

console.log(myBank.listAccount);

myBank.transfer("or","yair",20000)

myBank.showBalances()




class Animal {
    constructor( name, species){
        this.name = name,
        this.species = species,
        this.lastFedTime = 0
    }
    feed(){
        this.lastFedTime = new Date()
    }
}
class Carnivore extends Animal{
    feed(){
        console.log(`Feeding carnivore  ${this.species} -  meat served.`);
        this.lastFedTime = new Date()
    }
}

class Herbivore extends Animal{
    feed(){
        console.log(`Feeding herbivore ${this.species} - veggies served.`);
        this.lastFedTime = new Date()
    }
}

class Zookeeper{
    constructor(){
        this.listOfAnimals = []
    }
    addAnimal(animal){
        this.listOfAnimals.push(animal)
    }
    feedAll() {
        this.listOfAnimals.forEach(animal=>{
            animal.feed()
        })
    }
    getLastFed(name) {
        for(let animal of this.listOfAnimals){
            if(name === animal.name){
                return animal.lastFedTime
            }
        }
    }
    getBySpecies(species){
        const listSpecies = this.listOfAnimals.filter(specie => specie === species )
        console.log(listSpecies);
         
    }

}

const zoo = new Zookeeper();
zoo.addAnimal(new Carnivore("Simba", "Lion"));
zoo.addAnimal(new Herbivore("Longneck", "Giraffe"));
console.log(zoo.listOfAnimals);

zoo.feedAll();
console.log(zoo.listOfAnimals);

console.log(zoo.getLastFed("Simba"));

