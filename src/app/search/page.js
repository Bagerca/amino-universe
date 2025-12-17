"use client";
import React, { useState, useEffect } from 'react';
import { Search, ArrowLeft, Hexagon, Filter, Globe, Lock, Users, Gamepad2, Tv, BookOpen, Music, Palette, Smile } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

// --- НОВЫЕ ГЛОБАЛЬНЫЕ КАТЕГОРИИ ---
const CATEGORIES = [
  { id: 'all', name: 'Все', icon: <Globe size={18}/> },
  { id: 'Games', name: 'Игры', icon: <Gamepad2 size={18}/>, img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1000' },
  { id: 'Anime', name: 'Аниме', icon: '⛩️', img: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&q=80&w=1000' },
  { id: 'Manga', name: 'Манга/Манхва', icon: <BookOpen size={18}/>, img: 'https://images.unsplash.com/photo-1614583225154-5fcdda07019e?auto=format&fit=crop&q=80&w=1000' },
  { id: 'Movies', name: 'Кино/Сериалы', icon: <Tv size={18}/>, img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1000' },
  { id: 'Roleplay', name: 'Ролевые (RP)', icon: '🎭', img: 'https://images.unsplash.com/photo-1615751859063-47000e47d446?auto=format&fit=crop&q=80&w=1000' },
  { id: 'Art', name: 'Творчество', icon: <Palette size={18}/>, img: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=1000' },
  { id: 'Music', name: 'Музыка', icon: <Music size={18}/>, img: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000' },
  { id: 'Life', name: 'Общение/Лайф', icon: <Smile size={18}/>, img: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=1000' },
];

export default function SearchPage() {
  const router = useRouter();
  const [activeCat, setActiveCat] = useState('all');
  const [query, setQuery] = useState('');
  const [planets, setPlanets] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('my-amino-planets');
    if (saved) setPlanets(JSON.parse(saved));
  }, []);

  // Фильтрация
  const filteredPlanets = planets.filter(p => {
    // Проверяем категорию (если 'all', то берем всё)
    // Важно: p.category - это поле, которое мы добавим при создании
    // p.franchise - старое поле, поддерживаем совместимость через ИЛИ
    const categoryMatch = activeCat === 'all' || (p.category === activeCat) || (p.franchise === activeCat);
    
    const queryMatch = p.name.toLowerCase().includes(query.toLowerCase()) || 
                       p.tags.some(t => t.toLowerCase().includes(query.toLowerCase()));
    
    return categoryMatch && queryMatch;
  });

  return (
    <div className="min-h-screen bg-[#020617] text-white font-sans selection:bg-violet-500/30">
      
      {/* ФОН */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-deep-space"></div>
        <div className="absolute inset-0 bg-grid-white/[0.05]"></div>
      </div>

      {/* HEADER */}
      <div className="relative z-10 p-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/" className="p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors">
            <ArrowLeft size={24}/>
          </Link>
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20}/>
            <input 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск по названию или тегам..."
              className="w-full bg-[#15141F] border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-violet-500 transition-colors"
              autoFocus
            />
          </div>
        </div>

        {/* КАТЕГОРИИ (Слайдер) */}
        <div className="flex gap-3 overflow-x-auto hide-scrollbar mb-10 pb-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCat(cat.id)}
              className={`flex-shrink-0 flex items-center gap-2 px-5 py-3 rounded-xl border transition-all ${activeCat === cat.id ? 'bg-white text-black border-white font-bold shadow-lg scale-105' : 'bg-[#15141F] border-white/5 text-gray-400 hover:bg-white/5 hover:text-white'}`}
            >
              <span>{cat.icon}</span> <span className="whitespace-nowrap">{cat.name}</span>
            </button>
          ))}
        </div>

        {/* РЕЗУЛЬТАТЫ */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredPlanets.map(planet => (
            <div 
              key={planet.id}
              onClick={() => router.push(`/planet?id=${planet.id}`)}
              className="bg-[#15141F] border border-white/5 rounded-3xl overflow-hidden cursor-pointer group hover:border-violet-500/50 transition-all shadow-xl hover:-translate-y-1"
            >
              {/* Баннер */}
              <div className="h-32 bg-black relative overflow-hidden">
                {planet.banner ? <img src={planet.banner} className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"/> : <div className={`w-full h-full bg-gradient-to-br ${planet.color}`}></div>}
                {planet.privacy === 'private' && <div className="absolute top-3 right-3 bg-black/50 backdrop-blur rounded p-1 text-amber-400"><Lock size={12}/></div>}
                <div className="absolute inset-0 bg-gradient-to-t from-[#15141F] to-transparent"></div>
              </div>
              
              {/* Инфо */}
              <div className="p-5 pt-0 relative">
                <div className="w-14 h-14 rounded-xl border-4 border-[#15141F] bg-black absolute -top-7 left-4 overflow-hidden shadow-lg">
                  <img src={planet.img} className="w-full h-full object-cover"/>
                </div>
                <div className="mt-8">
                  <h3 className="font-bold text-lg text-white mb-1 truncate">{planet.name}</h3>
                  
                  {/* ТЕГИ */}
                  <div className="flex flex-wrap gap-2 mb-3 h-6 overflow-hidden">
                    {planet.tags && planet.tags.slice(0, 2).map(t => (
                      <span key={t} className="text-[10px] text-gray-400 bg-white/5 px-2 py-0.5 rounded">#{t}</span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-500 border-t border-white/5 pt-3">
                    <span className="flex items-center gap-1"><Users size={12}/> {planet.members}</span>
                    {/* Отображаем категорию */}
                    <span className="text-violet-400 font-bold truncate max-w-[80px]">
                      {CATEGORIES.find(c => c.id === planet.category)?.name || planet.category || 'Другое'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredPlanets.length === 0 && (
          <div className="text-center py-20 text-gray-600">
            <Hexagon size={48} className="mx-auto mb-4 opacity-20"/>
            <p>В этой категории пока пусто...</p>
          </div>
        )}

      </div>
    </div>
  );
}