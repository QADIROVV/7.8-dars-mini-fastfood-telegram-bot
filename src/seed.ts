import { connect, model } from 'mongoose';
import 'dotenv/config';
import { ProductSchema, Product } from './schemas/product.schema';

async function seed() {
  // Mongoose 7+ da bu style ishlaydi, eski opsiyalar kiritmang
  await connect(process.env.MONGO_URI as string);

  const ProductModel = model<Product>('Product', ProductSchema);

  // Avval bazadagi mahsulotlarni tozalash
  await ProductModel.deleteMany({});

  const products = [
    {
      name: "Coca-Cola",
      description: "Gazlangan ichimlik",
      price: 10000,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3M-xR4PTf-oldWP8s2UWBCDxtZatNqXs1NA&s",
      category: "drink"
    },
    {
      name: "Fanta",
      description: "Mevali gazlangan ichimlik",
      price: 9000,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDI4hVQFy-IjHMmZ_mD5Z4TChSJtKIhUEchQ&s",
      category: "drink"
    },
    {
      name: "Burger",
      description: "Go‘shtli yegulik",
      price: 25000,
      image: "https://maxway.uz/_next/image?url=https%3A%2F%2Fcdn.delever.uz%2Fdelever%2Fd075d76f-4a2f-45b6-95d1-8b32f364b913&w=3840&q=75",
      category: "food"
    },
    {
      name: "Hot-Dog",
      description: "Sosiska va non bilan",
      price: 20000,
      image: "https://potatorolls.com/wp-content/uploads/2020/10/Basic-Hot-Dogs-960x640.jpg",
      category: "food"
    },
    {
      name: "Shokoladli tort",
      description: "Shokolad va krem bilan",
      price: 18000,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8Ujgu_IxOdAEFFpsB9PIY_8qL8xS5KiOGzw&s",
      category: "dessert"
    },
    {
      name: "Muzqaymoq",
      description: "Vanil va shokolad",
      price: 12000,
      image: "https://oziqovqat.com/uploads/products/4670/1658300432-701b48ebfe4bd66967be306578857212.jpg",
      category: "dessert"
    }
  ];

  await ProductModel.insertMany(products);
  console.log("Seed tugadi! Mahsulotlar qo‘shildi ✅");
  process.exit(0);
}

seed().catch(err => {
  console.error("Xatolik yuz berdi:", err);
  process.exit(1);
});