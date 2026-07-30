import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Test account (hidden)
  const hashedPassword = await bcrypt.hash('OFkPoO@R2s', 12);
  const user = await prisma.user.upsert({
    where: { email: 'abacus-1ffaead8@example.com' },
    update: {},
    create: {
      email: 'abacus-1ffaead8@example.com',
      name: 'Test Admin',
      hashedPassword,
    },
  });

  await prisma.userStats.upsert({
    where: { userId: user.id },
    update: {},
    create: {
      userId: user.id,
      totalXp: 250,
      currentLevel: 3,
      currentStreak: 5,
      longestStreak: 5,
      totalStudyHours: 12.5,
      totalQuestions: 150,
      productivityScore: 85,
    },
  });

  await prisma.userProfile.upsert({
    where: { userId: user.id },
    update: {},
    create: {
      userId: user.id,
      examYear: 2026,
      targetUniversity: '\u0130T\u00dc',
      targetDepartment: 'Bilgisayar M\u00fchendisli\u011fi',
      tytNet: 80,
      aytNet: 55,
      wakeTime: '07:00',
      sleepTime: '23:00',
      dailyStudyGoal: 8,
      dailyQuestionGoal: 60,
      weakSubjects: ['Fizik', 'Kimya'],
      strongSubjects: ['Matematik', 'Geometri'],
      onboardingDone: true,
    },
  });

  console.log('Seed completed');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
