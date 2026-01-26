// prisma/seeds/profesor.seed.ts:
import { PrismaClient as PrismaProfesorClient } from '@prisma/client-profesor';

export async function seedProfesor() {
  const prisma = new PrismaProfesorClient();

  try {
    console.log('🌱 Seed de PROFESOR...');

    // 1) Crear/asegurar profesor base (email es UNIQUE ✅)
    const profesor = await prisma.profesor.upsert({
      where: { email: 'profe@t1m3.com' },
      update: {},
      create: {
        nombres: 'Juan',
        apellidos: 'Pérez',
        email: 'profe@t1m3.com',
        telefono: '0999999999',
        activo: true,
      },
    });

    // 2) Títulos del profesor (NO hay unique en Titulo, así que NO upsert)
    const titulos = [
      { nombre: 'Ingeniero en Sistemas', institucion: 'Universidad X', anioObtencion: 2020 },
      { nombre: 'Magíster en Software', institucion: 'Universidad Y', anioObtencion: 2023 },
    ];

    // Evitar duplicados: si ya hay al menos 1 título, no insertamos de nuevo
    const yaTiene = await prisma.titulo.findFirst({
      where: { profesorId: profesor.id },
    });

    if (!yaTiene) {
      await prisma.titulo.createMany({
        data: titulos.map((t) => ({
          ...t,
          profesorId: profesor.id,
        })),
      });
    }

    console.log('✅ Seed PROFESOR completado.');
  } finally {
    await prisma.$disconnect();
  }
}
