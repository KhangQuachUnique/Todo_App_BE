import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    const usersData = [];

    for (let i = 1; i <= 100; i++) {
        // Tạo vài todo cho mỗi user, số lượng ngẫu nhiên từ 1 đến 5
        const todos = [];
        const todosCount = Math.floor(Math.random() * 5) + 1;
        for (let j = 1; j <= todosCount; j++) {
            todos.push({
                title: `Todo ${j} của User ${i}`,
                completed: Math.random() > 0.5, // ngẫu nhiên true/false
            });
        }

        usersData.push({
            name: `User ${i}`,
            email: `user${i}@example.com`,
            todos: {
                create: todos,
            },
        });
    }

    // Tạo user cùng với todos liên quan
    for (const userData of usersData) {
        await prisma.user.create({
            data: userData,
        });
    }

    console.log('Seed hoàn thành: 100 users và todos.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
