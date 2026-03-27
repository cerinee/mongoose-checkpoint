require('dotenv').config();
const mongoose = require('mongoose');
const Person = require('./models/people')
const dns = require("node:dns/promises");


async function connectDb() {
    try {
        console.log(await dns.getServers());
        dns.setServers(["1.1.1.1"]);
        await mongoose.connect(process.env.MONGO_URI).then(() => console.log("Connected to MongoDB")).catch(err => console.log(err));

        const person = new Person({
            name: "Abdelbasset",
            age: 22,
            favoriteFoods: ["chakhchoukha"]
        });
        const savedPerson = await person.save();
        console.log("Saved person:", savedPerson);

        const arrayOfPeople = [
            { name: "cerine", age: 20, favoriteFoods: ["cannenoli", "junk food"] },
            { name: "lyna", age: 23, favoriteFoods: ["crispy chicken", "shawarma", "Burgers"] },
            { name: "Maria", age: 16, favoriteFoods: ["chakhchoukha", "burrito"] },
            { name: "Hadjer", age: 14, favoriteFoods: ["cannenoli", "burrito", "crispy chicken"] },
            { name: "Sara", age: 12, favoriteFoods: ["Cheese Burger", "pizza", "lasagna"] }
        ];

        const createdPeople = await Person.create(arrayOfPeople);
        console.log("People saved:", createdPeople);

        const people = await Person.find({ name: "Abdelbasset" });
        console.log("Found people:", people);

        async function PersonByFood(food){
            try{
                oneperson = await Person.findOne({favoriteFoods: food})
                console.log(oneperson);
            }catch (err){
                console.log(err)
            }
        }
        PersonByFood("crispy chicken")
        async function PersonById(personId){
            try{
                const found = await Person.findById(personId)
                console.log(onepersonn);
                found.favoriteFoods.push("hamburger");
                const updatedPerson = await person.save();
                console.log("Updated person:", updatedPerson);
            }catch(err){
                console.log(err)
            }
        }
        PersonById("ObjectId('69c2bb812a0a9483cb3c1022')")
        async function personByName(personName){
            try{
                const update =await Person.findOneAndUpdate({name: personName}, {$push: {age: 20}}, {new: true})
            }catch (err) {
                console.log(err);
            }
        }
        personByName("lyna");
        async function deletePerson(personId){
            try{
                const removed = await Person.findByIdAndRemove(personId)
            }catch (err) {
            console.log(err);
            }
        }
        async function removeMary() {
        try {
            const result = await Person.remove({ name: "Mary" });
            console.log("Delete result:", result);
            return result;
        } catch (err) {
        console.log(err);
        }
        }
        async function BurritoLovers() {
            try {
                const data = await Person.find({ favoriteFoods: "burrito" }).sort({ name: 1 }).limit(2).select("-age");  
                console.log(data);
                return data;
            } catch (err) {
                console.log(err);
            }
        }


    } catch (err) {
        console.error(err);

    }
}

connectDb();