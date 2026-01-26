// prisma/seeds/profesor.seed.ts:
import { PrismaClient as PrismaProfesorClient } from '@prisma/client-profesor';

export async function seedProfesor(prisma?: PrismaProfesorClient) {
  const client = prisma ?? new PrismaProfesorClient();

  try {
    console.log('🌱 Seed PROFESOR (mínimo)...');

    // Creamos 1 profesor demo fijo (para pruebas)
    const profesor = await client.profesor.upsert({
      where: { email: 'docente@t1m3.com' },
      update: { activo: true },
      create: {
        nombres: 'Docente',
        apellidos: 'Demo',
        email: 'docente@t1m3.com',
        telefono: '0000000000',
        activo: true,
      },
    });

    // Un título asociado (no upsert porque no hay unique en Titulo)
    const existeTitulo = await client.titulo.findFirst({
      where: { profesorId: profesor.id, nombre: 'Ingeniero' },
    });

    if (!existeTitulo) {
      await client.titulo.create({
        data: {
          nombre: 'Ingeniero',
          institucion: 'Universidad Demo',
          anioObtencion: 2020,
          profesorId: profesor.id,
        },
      });
    }

    console.log('✅ Seed PROFESOR completado.');
  } finally {
    if (!prisma) await client.$disconnect();
  }
}
