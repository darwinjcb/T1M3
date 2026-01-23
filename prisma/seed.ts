// prisma/seed.ts
import { seedUsuario } from './seeds/usuario.seed';

async function main() {
    console.log('🚀 Iniciando proceso de seeding...');
    await seedUsuario();
    console.log('🎉 Seeding finalizado correctamente.');
}

main().catch((e) => {
    console.error('❌ Error durante el seeding:', e);
    process.exit(1);
});
