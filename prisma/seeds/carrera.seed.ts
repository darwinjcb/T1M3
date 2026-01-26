// prisma/seeds/carrera.seed.ts:
import { PrismaClient as PrismaCarreraClient } from '@prisma/client-carrera';

export async function seedCarrera(prisma?: PrismaCarreraClient) {
  const client = prisma ?? new PrismaCarreraClient();

  try {
    console.log('🌱 Seed CARRERA (mínimo)...');

    await client.carrera.upsert({
      where: { nombre: 'Desarrollo de Software' },
      update: { activo: true },
      create: {
        nombre: 'Desarrollo de Software',
        descripcion: 'Carrera de tecnología',
        facultad: 'Tecnología',
        activo: true,
      },
    });

    const carrera = await client.carrera.findUnique({
      where: { nombre: 'Desarrollo de Software' },
    });
    if (!carrera) throw new Error('No se encontró la carrera');

    // Ciclos (no hay unique -> findFirst)
    const ciclos = [
      { numero: 1, nombre: 'Primer ciclo' },
      { numero: 2, nombre: 'Segundo ciclo' },
    ];

    for (const c of ciclos) {
      const existe = await client.ciclo.findFirst({
        where: { carreraId: carrera.id, numero: c.numero },
      });
      if (!existe) {
        await client.ciclo.create({
          data: { carreraId: carrera.id, numero: c.numero, nombre: c.nombre },
        });
      }
    }

    const ciclo1 = await client.ciclo.findFirst({
      where: { carreraId: carrera.id, numero: 1 },
    });
    if (!ciclo1) throw new Error('No se encontró el ciclo 1');

    // Materias (codigo es unique)
    const materias = [
      { codigo: 'DS101', nombre: 'Programación I', creditos: 4 },
      { codigo: 'DS102', nombre: 'Bases de Datos I', creditos: 4 },
      { codigo: 'DS103', nombre: 'Lógica de Programación', creditos: 3 },
    ];

    for (const m of materias) {
      await client.materia.upsert({
        where: { codigo: m.codigo },
        update: {
          nombre: m.nombre,
          creditos: m.creditos,
          carreraId: carrera.id,
          cicloId: ciclo1.id,
        },
        create: {
          codigo: m.codigo,
          nombre: m.nombre,
          creditos: m.creditos,
          carreraId: carrera.id,
          cicloId: ciclo1.id,
        },
      });
    }

    console.log('✅ Seed CARRERA completado.');
  } finally {
    if (!prisma) await client.$disconnect();
  }
}
