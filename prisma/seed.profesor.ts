// prisma/seed.profesor.ts:

import { cargarEnv } from './utils/env';
cargarEnv();

import { seedProfesor } from './seeds/profesor.seed';

async function main() {
    console.log('🚀 Ejecutando seed PROFESOR...');
    await seedProfesor();
    console.log('🎉 Seed PROFESOR terminado.');
}

main().catch((e) => {
    console.error('❌ Error en seed PROFESOR:', e);
    process.exit(1);
});
