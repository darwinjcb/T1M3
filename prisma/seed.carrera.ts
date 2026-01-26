// prisma/seed.carrera.ts:

import { cargarEnv } from './utils/env';
cargarEnv();

import { seedCarrera } from './seeds/carrera.seed';

async function main() {
  console.log('🚀 Ejecutando seed CARRERA...');
  await seedCarrera();
  console.log('🎉 Seed CARRERA terminado.');
}

main().catch((e) => {
  console.error('❌ Error en seed CARRERA:', e);
  process.exit(1);
});
