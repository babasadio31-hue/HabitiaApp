const { PrismaClient } = require('@prisma/client');

const urls = [
  {
    name: "aws-0-eu-central-1:6543 (transaction pooler)",
    url: "postgresql://postgres.imgksnyontkyrhuueqtz:qr7XqjKHVsIyHHns@aws-0-eu-central-1.pooler.supabase.com:6543/postgres?pgbouncer=true&sslmode=require"
  },
  {
    name: "aws-1-eu-central-1:6543 (transaction pooler)",
    url: "postgresql://postgres.imgksnyontkyrhuueqtz:qr7XqjKHVsIyHHns@aws-1-eu-central-1.pooler.supabase.com:6543/postgres?pgbouncer=true&sslmode=require"
  },
  {
    name: "aws-0-eu-central-1:5432 (session pooler)",
    url: "postgresql://postgres.imgksnyontkyrhuueqtz:qr7XqjKHVsIyHHns@aws-0-eu-central-1.pooler.supabase.com:5432/postgres?sslmode=require"
  },
  {
    name: "aws-1-eu-central-1:5432 (session pooler)",
    url: "postgresql://postgres.imgksnyontkyrhuueqtz:qr7XqjKHVsIyHHns@aws-1-eu-central-1.pooler.supabase.com:5432/postgres?sslmode=require"
  }
];

async function testOne(name, url) {
  console.log(`--- Testing: ${name} ---`);
  const prisma = new PrismaClient({
    datasources: {
      db: { url }
    }
  });

  try {
    const start = Date.now();
    // Use a simple query that hits the database
    const result = await prisma.$queryRaw`SELECT 1 as val`;
    console.log(`✅ Success in ${Date.now() - start}ms! Result:`, result);
  } catch (error) {
    console.error(`❌ Failed! Error message:`);
    console.error(error.message || error);
  } finally {
    await prisma.$disconnect();
  }
}

async function testAll() {
  for (const item of urls) {
    await testOne(item.name, item.url);
    console.log("\n");
  }
}

testAll();
