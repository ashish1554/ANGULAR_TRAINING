// Create a PersonInfo object with some basic informations like firstname, lastname, age with proper types

// PersonInfo should have address details with city, pincode & street

// Remember a person having multiple contact numbers

// - write method to get fullname of a person

// -write method to get full address of person

// -create appropriate interfaces for all objects


interface Address {
    city: string;
    pincode: number;
    street: string;
}

interface PersonInfo {
    firstName: string;
    lastName: string;
    age: number;
    address: Address;
    contactNumbers: string[];
    getFullName():string;
    getFullAddress():string;
}

const person: PersonInfo = {
    firstName: "Ashish",
    lastName: "Pateliya",
    age: 25,
    address: {
        city: "Ahmedabad",
        pincode: 382350,
        street: "Nikol"
    },
    contactNumbers: ["8758852343", "8758852344"],
    getFullName: function() {
        return this.firstName + " " + this.lastName;
    },
    getFullAddress: function() {
        return this.address.street + ", " + this.address.city + " - " + this.address.pincode;
    }
}
console.log(person.getFullName());
console.log(person.getFullAddress());