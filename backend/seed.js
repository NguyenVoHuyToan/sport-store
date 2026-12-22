require("dotenv").config();

const mongoose = require("mongoose");
const Product = require("./model/Product");
const products = require("./data/advancedProducts.json");

const seedProducts = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI must be configured before seeding products.");
    }

    await mongoose.connect(process.env.MONGO_URI);
    const operations = products.map((source) => {
      const document = {
        ...source,
        discountPrice: source.discountPrice || 0,
      };
      delete document.priceRange;

      return {
        updateOne: {
          filter: { slug: document.slug },
          update: { $setOnInsert: document },
          upsert: true,
        },
      };
    });

    const result = await Product.bulkWrite(operations);
    console.log(`Seeded ${result.upsertedCount} new products; existing products were left unchanged.`);
  } catch (error) {
    console.error("Product seeding failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedProducts();
