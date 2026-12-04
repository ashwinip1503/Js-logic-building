// 5. Exercise 5 – Multiple callbacks
// Intermediate challenge

// Your task:
// 1. Create displayProducts(callback) to display all products using forEach().
// 2. Create addProduct(newProduct, callback) to add a product after 2 seconds.
// 3. After adding the product, execute the callback.
// 4. Create showMessage() to print "Product added successfully!".
// 5. Execute both the display function and message function after adding the product.


const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 }
];

function displayProducts() {
    products.forEach((product) => {
        console.log(product.name, "-", product.price);
    });
}

function showMessage() {
    console.log("Product added successfully!");
}

function addProduct(newData, callback) {
    setTimeout(() => {
        products.push(newData);

        callback();
    }, 2000);
}

// Function to execute both callbacks
function executeCallbacks() {
    showMessage();
    displayProducts();
}

addProduct(
    { id: 3, name: "Headphones", price: 2000 },
    executeCallbacks
);
