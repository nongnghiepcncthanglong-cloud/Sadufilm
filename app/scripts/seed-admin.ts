import { prisma } from '../src/lib/prisma'; import bcrypt from 'bcryptjs';
const [email,password]=process.argv.slice(2);if(!email||!password||password.length<12)throw new Error('Dùng: npm run db:seed-admin -- email@example.com mat-khau-it-nhat-12-ky-tu');
prisma.user.upsert({where:{email},update:{role:'SUPER_ADMIN'},create:{email,passwordHash:await bcrypt.hash(password,12),role:'SUPER_ADMIN',name:'Quản trị viên'}}).then(()=>console.log('Đã tạo/cập nhật Super Admin')).finally(()=>prisma.$disconnect());
