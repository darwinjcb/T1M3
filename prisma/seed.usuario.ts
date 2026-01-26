// prisma/seed.usuario.ts:

import { cargarEnv } from './utils/env';
cargarEnv();

import { seedUsuario } from './seeds/usuario.seed';

async function main() {
    console.log('🚀 Ejecutando seed USUARIO...');
    await seedUsuario();
    console.log('🎉 Seed USUARIO terminado.');
}

main().catch((e) => {
    console.error('❌ Error en seed USUARIO:', e);
    process.exit(1);
});
