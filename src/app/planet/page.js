"use client";
import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import PlanetUI from '@/components/PlanetUI';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

// Этот компонент читает ID из адресной строки
function PlanetContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id'); // Получаем "genshin" из ?id=genshin

  if (!id) {
    return (
      <div className="min-h-screen bg-[#0b0a14] flex flex-col items-center justify-center text-white">
        <h1 className="text-2xl font-bold mb-4">Ошибка навигации</h1>
        <Link href="/" className="px-4 py-2 bg-violet-600 rounded-xl flex items-center gap-2">
          <ArrowLeft size={16}/> Вернуться на базу
        </Link>
      </div>
    );
  }

  return <PlanetUI planetId={id} />;
}

// Обертка Suspense обязательна для useSearchParams в Next.js
export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0b0a14] flex items-center justify-center text-violet-500">Загрузка данных сектора...</div>}>
      <PlanetContent />
    </Suspense>
  );
}