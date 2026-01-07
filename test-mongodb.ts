// test-mongodb.ts
import { db } from "./lib/prisma";

async function testMongoDB() {
  try {
    console.log("🔗 Testing MongoDB connection...");
    
    // Test connection
    await db.$connect();
    console.log("✅ Connected to MongoDB");
    
    // Insert a test user
    const testUser = await db.user.create({
      data: {
        name: "Test User",
        email: "test@example.com",
        password: "hashed_password",
        role: "STUDENT",
      },
    });
    
    console.log("✅ Test user created with ID:", testUser.id);
    
    // Query users
    const users = await db.user.findMany();
    console.log(`✅ Total users in database: ${users.length}`);
    
    await db.$disconnect();
    console.log("✅ MongoDB test completed successfully!");
    
  } catch (error: unknown) {
    const err = error as { code?: string; message?: string };
    console.error("❌ MongoDB error:");
    console.error("Code:", err.code);
    console.error("Message:", err.message);
    
    if (err.code === 'P1001') {
      console.log("\n🔧 Fix: Check your DATABASE_URL in .env.local");
      console.log("🔧 Make sure MongoDB Atlas cluster is accessible");
    }
  }
}

testMongoDB();