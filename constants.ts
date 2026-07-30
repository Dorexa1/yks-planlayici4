export const SUBJECTS = [
  'Matematik', 'Türkçe', 'Fizik', 'Kimya', 'Biyoloji',
  'Tarih', 'Coğrafya', 'Felsefe', 'İngilizce', 'Geometri'
] as const;

export const SUBJECT_COLORS: Record<string, string> = {
  'Matematik': '#f97316',
  'Türkçe': '#60B5FF',
  'Fizik': '#FF9149',
  'Kimya': '#80D8C3',
  'Biyoloji': '#72BF78',
  'Tarih': '#FF9898',
  'Coğrafya': '#A19AD3',
  'Felsefe': '#FF90BB',
  'İngilizce': '#FF6363',
  'Geometri': '#f59e0b',
  'Genel': '#94a3b8',
};

export const PRIORITIES = ['Düşük', 'Orta', 'Yüksek', 'Kritik'] as const;

export const PRIORITY_MULTIPLIERS: Record<string, number> = {
  'Düşük': 1,
  'Orta': 1.5,
  'Yüksek': 2,
  'Kritik': 3,
};

export const LEVEL_THRESHOLDS = [
  { min: 0, max: 500, name: 'Başlangıç', range: '1-5' },
  { min: 500, max: 2000, name: 'Öğrenci', range: '6-15' },
  { min: 2000, max: 5000, name: 'Disiplinli', range: '16-30' },
  { min: 5000, max: 15000, name: 'Savaşçı', range: '31-50' },
  { min: 15000, max: 35000, name: 'Makine', range: '51-70' },
  { min: 35000, max: 70000, name: 'Elite', range: '71-90' },
  { min: 70000, max: Infinity, name: 'Efsane', range: '91-100' },
];

export function getLevelFromXp(xp: number): { level: number; name: string; progress: number; xpForNext: number } {
  const totalXp = Math.max(0, xp);
  let level = 1;
  if (totalXp < 500) level = Math.floor(totalXp / 100) + 1;
  else if (totalXp < 2000) level = Math.floor((totalXp - 500) / 150) + 6;
  else if (totalXp < 5000) level = Math.floor((totalXp - 2000) / 200) + 16;
  else if (totalXp < 15000) level = Math.floor((totalXp - 5000) / 500) + 31;
  else if (totalXp < 35000) level = Math.floor((totalXp - 15000) / 1000) + 51;
  else if (totalXp < 70000) level = Math.floor((totalXp - 35000) / 1750) + 71;
  else level = Math.min(100, Math.floor((totalXp - 70000) / 3000) + 91);
  level = Math.max(1, Math.min(100, level));
  const tier = LEVEL_THRESHOLDS.find((t: any) => totalXp >= t.min && totalXp < t.max) ?? LEVEL_THRESHOLDS[0];
  const tierRange = tier?.max === Infinity ? 100000 : (tier?.max ?? 500) - (tier?.min ?? 0);
  const tierProgress = totalXp - (tier?.min ?? 0);
  const progress = Math.min(100, (tierProgress / tierRange) * 100);
  return { level, name: tier?.name ?? 'Başlangıç', progress, xpForNext: (tier?.max === Infinity ? totalXp + 3000 : (tier?.max ?? 500)) - totalXp };
}

export const ACHIEVEMENTS_LIST = [
  { key: 'ilk_adim', title: 'İlk Adım', description: 'İlk görevini tamamla', xp: 25, category: 'Disiplin', icon: '🎯' },
  { key: 'streak_3', title: '3 Gün Streak', description: '3 gün üst üste çalış', xp: 50, category: 'Streak', icon: '🔥' },
  { key: 'streak_7', title: '7 Gün Streak', description: '7 gün üst üste çalış', xp: 100, category: 'Streak', icon: '🔥' },
  { key: 'streak_30', title: '30 Gün Streak', description: '30 gün üst üste çalış', xp: 500, category: 'Streak', icon: '🔥' },
  { key: 'soru_100', title: '100 Soru', description: '100 soru çöz', xp: 75, category: 'Soru Sayısı', icon: '📝' },
  { key: 'soru_1000', title: '1000 Soru', description: '1000 soru çöz', xp: 300, category: 'Soru Sayısı', icon: '📝' },
  { key: 'pomodoro_ustasi', title: 'Pomodoro Ustası', description: '10 pomodoro tamamla', xp: 100, category: 'Pomodoro', icon: '⏱️' },
  { key: 'mukemmel_hafta', title: 'Mükemmel Hafta', description: 'Bir haftada tüm görevleri tamamla', xp: 200, category: 'Disiplin', icon: '⭐' },
  { key: 'asla_birakma', title: 'Asla Bırakma', description: '14 gün hiç görev kaçırmama', xp: 250, category: 'Disiplin', icon: '💪' },
  { key: 'sabah_kusu', title: 'Sabah Kuşu', description: "7'den önce çalışmaya başla", xp: 50, category: 'Çalışma Saati', icon: '🌅' },
  { key: 'gece_kusu', title: 'Gece Kuşu', description: 'Gece 23\'ten sonra çalış', xp: 50, category: 'Çalışma Saati', icon: '🌙' },
  { key: 'on_saat', title: '10 Saat Günü', description: 'Bir günde 10 saat çalış', xp: 150, category: 'Çalışma Saati', icon: '💎' },
  { key: 'yks_savascisi', title: 'YKS Savaşçısı', description: '100 gün streak', xp: 1000, category: 'Streak', icon: '🏆' },
];

export const YKS_DATE = new Date('2026-06-14T10:00:00+03:00');
