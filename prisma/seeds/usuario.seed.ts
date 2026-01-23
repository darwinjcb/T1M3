// prisma/seeds/usuario.seed.ts
import { PrismaClient as PrismaUsuarioClient } from '@prisma/client-usuario';

export async function seedUsuario() {
    const prisma = new PrismaUsuarioClient();

    try {
        console.log('🌱 Seeding USUARIO (RBAC)...');

        // 1) Roles base
        const roles = [
            { nombre: 'ADMIN', descripcion: 'Rol administrador', esSistema: true },
            { nombre: 'DOCENTE', descripcion: 'Rol docente', esSistema: true },
            { nombre: 'ESTUDIANTE', descripcion: 'Rol estudiante', esSistema: true },
        ];

        for (const r of roles) {
            await prisma.rol.upsert({
                where: { nombre: r.nombre }, // ✅ nombre es unique en Rol
                update: {},
                create: r,
            });
        }

        // 2) Permisos base (usa "codigo", no "nombre")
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
            await prisma.permiso.upsert({
                where: { codigo: p.codigo }, // ✅ codigo es unique en Permiso
                update: {
                    // opcional: si cambias descripción/categoría en el seed, se actualiza
                    descripcion: p.descripcion,
                    categoria: p.categoria,
                },
                create: p,
            });
        }

        // 3) Asignar TODOS los permisos al rol ADMIN
        const rolAdmin = await prisma.rol.findUnique({
            where: { nombre: 'ADMIN' },
        });
        if (!rolAdmin) throw new Error('No se encontró el rol ADMIN');

        const permisosDb = await prisma.permiso.findMany();

        await prisma.rolPermiso.createMany({
            data: permisosDb.map((permiso) => ({
                rolId: rolAdmin.id,
                permisoId: permiso.id,
            })),
            skipDuplicates: true, // ✅ funciona por @@unique([rolId, permisoId])
        });

        // 4) Usuario admin inicial (passwordHash es obligatorio)
        await prisma.usuario.upsert({
            where: { email: 'admin@t1m3.com' }, // ✅ email es unique
            update: {
                // opcional: si quieres que siempre quede con rol ADMIN
                rolId: rolAdmin.id,
                activo: true,
            },
            create: {
                nombre: 'Administrador',
                email: 'admin@t1m3.com',
                passwordHash: 'SEED_TEMP_HASH', // ✅ requerido (luego lo cambias por hash real)
                tipoUsuario: 'OTRO',
                rolId: rolAdmin.id,
                activo: true,
            },
        });

        console.log('✅ Seed USUARIO completado.');
    } finally {
        await prisma.$disconnect();
    }
}
