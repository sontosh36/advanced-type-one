// union and intersection types

// Union types allow a variable to hold multiple types
// union type (|)

type Product = string | number;
const getProduct = (product: Product) => {
    console.log(`Product: ${product}`);
}
getProduct('Laptop');
getProduct(12345);

// Intersection types allow a variable to hold multiple types at the same time
// intersection type (&)
type User = {
    name: string;
    age: number;
    id: number;
}
type Admin = {
    role: string;
}
type AdminUser = User & Admin;

const adminOnly: AdminUser = {
    name: "Stacey",
    age: 30,
    id: 1,
    role: "Administrator"
}