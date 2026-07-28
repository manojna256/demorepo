use ('ecommerce');

db.products.updateMany(
    {category: "Electronics"},
    {$inc:{price: 100}}
);