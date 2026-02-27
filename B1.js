let products = [
  {
    id: "P01",
    name: "Laptop Macbook Pro M3",
    price: 2000,
    category: "Laptop",
    instock: true,
  },
  {
    id: "P02",
    name: "Chuot khong day logitect",
    price: 45,
    category: "Phu kien",
    instock: true,
  },
  {
    id: "P03",
    name: "Ban phim co Keychron",
    category: "Phu kien",
    instock: false,
  },
  {
    id: "P04",
    name: "Man hinh Dell Ultrasharp",
    price: 450,
    category: "Man hinh",
    instock: true,
  },
  {
    id: "P05",
    name: "Tai nghe Sony Wh-100XM5",
    price: 350,
    category: "Phu kien",
    instock: true,
  },
];

let targetProduct = products.find(function (item) {
  return item.id === "P03";
});

if (targetProduct !== undefined) {
  console.log(targetProduct);
} else {
  console.log("Khong tim thay san pham");
}

let isPriceValid = true;

for (let i = 0; i < products.length; i++) {
  let currentProduct = products[i];

  if (currentProduct.price <= 0) {
    isPriceValid = false;
    break;
  }
}

if (isPriceValid === true) {
  console.log("Du lieu bang gia hop le");
} else {
  console.log("Phat hien san pham chua cap nhat gia");
}
