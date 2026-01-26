// prisma/seeds/usuario.seed.ts
import { PrismaClient as PrismaUsuarioClient } from '@prisma/client-usuario';

export async function seedUsuario(prisma?: PrismaUsuarioClient) {
  const client = prisma ?? new PrismaUsuarioClient();

  try {
    console.log('🌱 Seed USUARIO (RBAC)...');

    // Roles base
    const roles = [
      { nombre: 'ADMIN', descripcion: 'Rol administrador', esSistema: true },
      { nombre: 'DOCENTE', descripcion: 'Rol docente', esSistema: true },
      { nombre: 'ESTUDIANTE', descripcion: 'Rol estudiante', esSistema: true },
    ];

    for (const r of roles) {
      await client.rol.upsert({
        where: { nombre: r.nombre },
        update: { descripcion: r.descripcion, esSistema: r.esSistema },
        create: r,
      });
    }

    // Permisos base
    const permisos = [
      { codigo: 'USUARIO_CREAR', descripcion: 'Crear usuarios', categoria: 'USUARIOS' },
      { codigo: 'USUARIO_LEER', descripcion: 'Leer usuarios', categoria: 'USUARIOS' },
      { codigo: 'USUARIO_EDITAR', descripcion: 'Editar usuarios', categoria: 'USUARIOS' },
      { codigo: 'USUARIO_ELIMINAR', descripcion: 'Eliminar usuarios', categoria: 'USUARIOS' },

      { codigo: 'ROL_CREAR', descripcion: 'Crear roles', categoria: 'SEGURIDAD' },
      { codigo: 'ROL_LEER', descripcion: 'Leer roles', categoria: 'SEGURIDAD' },
      { codigo: 'ROL_EDITAR', descripcion: 'Editar roles', categoria: 'SEGURIDAD' },
      { codigo: 'ROL_ELIMINAR', descripcion: 'Eliminar roles', categoria: 'SEGURIDAD' },
    ];

    for (const p of permisos) {
      await client.permiso.upsert({
        where: { codigo: p.codigo },
        update: { descripcion: p.descripcion, categoria: p.categoria },
        create: p,
      });
    }

    // Asignar todos los permisos al rol ADMIN
    const rolAdmin = await client.rol.findUnique({ where: { nombre: 'ADMIN' } });
    if (!rolAdmin) throw new Error('No se encontró el rol ADMIN');

    const permisosDb = await client.permiso.findMany();
    await client.rolPermiso.createMany({
      data: permisosDb.map((permiso) => ({
        rolId: rolAdmin.id,
        permisoId: permiso.id,
      })),
      skipDuplicates: true,
    });

    console.log('✅ Seed USUARIO completado.');
  } finally {
    if (!prisma) await client.$disconnect();
  }
}
