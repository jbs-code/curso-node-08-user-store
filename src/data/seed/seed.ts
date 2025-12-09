import {
  CategoryModel,
  MongoDatabase,
  ProductModel,
  UserModel,
} from "../mongo";

import { envs } from "../../config";
import { seedData } from "./data";

(async () => {
  await MongoDatabase.connect({
    dbName: envs.DB_NAME,
    mongoUrl: envs.MONGO_URL,
  });

  await main();

  await MongoDatabase.disconnect();
  console.log('SEEDED!')
})();

const randomBetween0andX = (x: number) => {
  return Math.floor(Math.random() * x);
};

async function main() {
  //Delete DB data
  await Promise.all([
    UserModel.deleteMany(),
    CategoryModel.deleteMany(),
    ProductModel.deleteMany(),
  ]);

  //Create users
  const users = await UserModel.insertMany(seedData.users);

  //Create Categories
  const categories = await CategoryModel.insertMany(
    seedData.categories.map((category) => {
      return {
        ...category,
        user: users[0]._id,
      };
    })
  );

  const products = await ProductModel.insertMany(
    seedData.products.map((product) => {
      return {
        ...product,
        user: users[randomBetween0andX(seedData.users.length - 1)]._id,
        category:
          categories[randomBetween0andX(seedData.categories.length - 1)]._id,
      };
    })
  );
}
