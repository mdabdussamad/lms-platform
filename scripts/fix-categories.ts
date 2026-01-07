// scripts/fix-categories.ts
import { prisma } from "@/lib/prisma";

async function fixEmptyCategories() {
  try {
    const result = await prisma.course.updateMany({
      where: {
        OR: [         
          { category: "" },                
        ],
      },
      data: {
        category: "Uncategorized",
      },
    });

    console.log(`✅ Successfully updated ${result.count} courses with empty or null category`);
  } catch (error) {
    console.error("❌ Error updating categories:", error);
  } finally {
    await prisma.$disconnect();
  }
}

fixEmptyCategories();