// Create a PersonInfo object with some basic informations like firstname, lastname, age with proper types
var person = {
    firstName: "Ashish",
    lastName: "Pateliya",
    age: 25,
    address: {
        city: "Ahmedabad",
        pincode: 382350,
        street: "Nikol"
    },
    contactNumbers: ["8758852343", "8758852344"],
    getFullName: function () {
        return this.firstName + " " + this.lastName;
    },
    getFullAddress: function () {
        return this.address.street + ", " + this.address.city + " - " + this.address.pincode;
    }
};
console.log(person.getFullName());
console.log(person.getFullAddress());
