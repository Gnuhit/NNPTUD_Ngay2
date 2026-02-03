// Câu 1
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}

// Câu 2
const products = [
    new Product(1, "Áo thun nam basic", 199000, 50, "Thời trang", true),
    new Product(2, "Quần jean nữ", 399000, 30, "Thời trang", true),
    new Product(3, "Giày sneaker trắng", 850000, 12, "Giày dép", true),
    new Product(4, "Dép sandal", 250000, 0, "Giày dép", false),
    new Product(5, "Balo laptop", 550000, 18, "Phụ kiện", true),
    new Product(6, "Ví da nam", 320000, 25, "Phụ kiện", true),
    new Product(7, "Mũ lưỡi trai", 180000, 0, "Phụ kiện", true),
    new Product(8, "Áo khoác hoodie", 620000, 10, "Thời trang", true)
];

// Câu 3
const productNamePrice = products.map(product => ({
    name: product.name,
    price: product.price
}));
console.log("Câu 3 - Mảng name và price:");
console.log(productNamePrice);

// Câu 4
const productsInStock = products.filter(product => product.quantity > 0);
console.log("\nCâu 4 - Sản phẩm còn tồn kho:");
console.log(productsInStock);

// Câu 5
const hasExpensiveProduct = products.some(product => product.price > 30000000);
console.log("\nCâu 5 - Có sản phẩm giá trên 30,000,000:", hasExpensiveProduct);

// Câu 6
const accessoriesProducts = products.filter(product => product.category === "Phụ kiện");
const allAccessoriesAvailable = accessoriesProducts.every(product => product.isAvailable === true);
console.log("\nCâu 6 - Tất cả sản phẩm Phụ kiện đang bán:", allAccessoriesAvailable);

// Câu 7
const totalInventoryValue = products.reduce((total, product) => {
    return total + (product.price * product.quantity);
}, 0);
console.log("\nCâu 7 - Tổng giá trị tồn kho:", totalInventoryValue.toLocaleString('vi-VN'), "VND");

// Câu 8
console.log("\nCâu 8 - Danh sách sản phẩm:");
for (const product of products) {
    const status = product.isAvailable ? "Đang bán" : "Ngừng bán";
    console.log(`${product.name} - ${product.category} - ${status}`);
}

// Câu 9
console.log("\nCâu 9 - Thuộc tính và giá trị của sản phẩm đầu tiên:");
for (const key in products[0]) {
    console.log(`${key}: ${products[0][key]}`);
}

// Câu 10
const availableInStockProducts = products
    .filter(product => product.isAvailable === true && product.quantity > 0)
    .map(product => product.name);
console.log("\nCâu 10 - Danh sách tên sản phẩm đang bán và còn tồn kho:");
console.log(availableInStockProducts);