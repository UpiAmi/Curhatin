const { PrismaClient } = require('@prisma/client');
(async () => {
  try {
    const p = new PrismaClient();
    await p.$connect();
    console.log('connected');
    await p.$disconnect();
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
})();