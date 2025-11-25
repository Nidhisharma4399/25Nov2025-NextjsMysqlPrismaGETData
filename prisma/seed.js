import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  // Add sample data if tables are empty, e.g.:
  // await prisma.businesscategories_tbl.create({ data: { name: 'Test Category' } });
  console.log('Seeding complete');
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());