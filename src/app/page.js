"use client";
import React, { useState, useEffect, useRef } from 'react';
import { User, MessageCircle, Search, Sparkles, Hexagon, Plus, X, Upload, Image as ImageIcon, Zap, ChevronRight, Users, Edit, Trash2, Globe, Compass, Hash, Lock, LayoutGrid, Layers } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import UserProfileModal from '@/components/UserProfile';
import { ChatModule } from '@/components/PlanetUI';

// --- УТИЛИТА СЖАТИЯ (Спасает от QuotaExceededError) ---
const compressImage = (file) => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        // Ограничиваем размер до 800px, это уменьшает вес в 10-50 раз
        const MAX_WIDTH = 800;
        const scaleSize = MAX_WIDTH / img.width;
        const width = (scaleSize < 1) ? MAX_WIDTH : img.width;
        const height = (scaleSize < 1) ? img.height * scaleSize : img.height;

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        
        // Сжимаем в JPEG с качеством 0.7
        resolve(canvas.toDataURL('image/jpeg', 0.7)); 
      };
    };
  });
};

// --- СПИСОК ФРАНШИЗ ---
const FRANCHISES = [
  "Original (Ориджинал)", "Genshin Impact", "Honkai: Star Rail", "Zenless Zone Zero",
  "Minecraft", "Roblox", "Chainsaw Man", "Naruto", "K-Pop", "IT & Coding"
];

// --- МОДАЛКА СОЗДАНИЯ ---
const CreateModal = ({ isOpen, onClose, onCreate, planetToEdit }) => {
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState('');
  const [selectedGradient, setSelectedGradient] = useState("from-violet-600 to-fuchsia-600");
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [bannerPreview, setBannerPreview] = useState(null);
  const [privacy, setPrivacy] = useState('public');
  const [franchise, setFranchise] = useState(FRANCHISES[0]); 

  const avatarInputRef = useRef(null);
  const bannerInputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      if (planetToEdit) {
        setName(planetToEdit.name);
        setDesc(planetToEdit.desc);
        setTags(planetToEdit.tags || []);
        setAvatarPreview(planetToEdit.img);
        setBannerPreview(planetToEdit.banner);
        setSelectedGradient(planetToEdit.color);
        setPrivacy(planetToEdit.privacy || 'public');
        setFranchise(planetToEdit.franchise || FRANCHISES[0]);
      } else {
        setName(''); setDesc(''); setTags([]); setAvatarPreview(null); setBannerPreview(null); setPrivacy('public'); setFranchise(FRANCHISES[0]);
      }
    }
  }, [isOpen, planetToEdit]);

  if (!isOpen) return null;

  const GRADIENTS = ["from-violet-600 to-fuchsia-600", "from-blue-600 to-cyan-500", "from-emerald-500 to-teal-400", "from-orange-500 to-red-600", "from-pink-500 to-rose-500"];
  
  // ИСПОЛЬЗУЕМ СЖАТИЕ ПРИ ЗАГРУЗКЕ ФАЙЛА
  const handleFileChange = async (e, setPreview) => {
    const file = e.target.files[0];
    if (file) {
      const compressed = await compressImage(file);
      setPreview(compressed);
    }
  };

  const handleAddTag = (e) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      if (tags.length < 3) {
        setTags([...tags, tagInput.trim()]);
        setTagInput('');
      }
    }
  };

  const handleSubmit = () => {
    if (!name) return;
    const defaultChannels = [{ id: 'main_hall', name: 'Общий Зал', desc: 'Главное место для общения', cover: `https://api.dicebear.com/9.x/shapes/svg?seed=${name}_chat` }];

    const newPlanet = {
      id: planetToEdit ? planetToEdit.id : Date.now().toString(),
      name, desc: desc || "Добро пожаловать.", members: planetToEdit ? planetToEdit.members : "1", role: "Creator",
      img: avatarPreview || `https://api.dicebear.com/9.x/shapes/svg?seed=${name}`,
      banner: bannerPreview, color: selectedGradient, tags, privacy,
      franchise, 
      modules: planetToEdit ? planetToEdit.modules : { chats: true, posts: true, gallery: false, polls: false },
      menuOrder: planetToEdit ? planetToEdit.menuOrder : ['posts', 'chats', 'gallery', 'polls'],
      channels: planetToEdit ? planetToEdit.channels : defaultChannels,
      joinRequests: planetToEdit ? (planetToEdit.joinRequests || []) : []
    };
    onCreate(newPlanet);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#020617]/90 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative w-full max-w-2xl bg-[#15141F] border border-white/10 rounded-[32px] overflow-hidden shadow-2xl flex flex-col max-h-[90vh] animate-fade-in-up">
        <div className="flex justify-between items-center p-6 border-b border-white/5 bg-[#0b0a14]/50">
          <h2 className="text-xl font-black flex items-center gap-2 text-white"><Hexagon className="text-violet-500" size={24}/> {planetToEdit ? 'Настройка' : 'Создание'}</h2>
          <button onClick={onClose}><X size={20} className="text-gray-400 hover:text-white"/></button>
        </div>
        <div className="overflow-y-auto p-6 space-y-6 custom-scrollbar">
          <div className="relative group mb-8">
            <div onClick={() => bannerInputRef.current.click()} className={`relative h-32 rounded-2xl border-2 border-dashed border-white/10 overflow-hidden cursor-pointer hover:border-violet-500 ${!bannerPreview ? 'bg-[#0b0a14]' : ''}`}>
              {bannerPreview ? <img src={bannerPreview} className="w-full h-full object-cover" /> : <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500"><ImageIcon size={32} /><span className="text-xs font-bold">Обложка</span></div>}
              <input type="file" ref={bannerInputRef} onChange={(e) => handleFileChange(e, setBannerPreview)} className="hidden" accept="image/*" />
            </div>
            <div className="absolute -bottom-6 left-6">
              <div onClick={() => avatarInputRef.current.click()} className="w-20 h-20 rounded-2xl bg-[#15141F] border-4 border-[#15141F] overflow-hidden cursor-pointer relative shadow-lg">
                {avatarPreview ? <img src={avatarPreview} className="w-full h-full object-cover" /> : <div className="w-full h-full bg-[#1F1D2B] flex items-center justify-center text-gray-500"><Plus size={24} /></div>}
                <input type="file" ref={avatarInputRef} onChange={(e) => handleFileChange(e, setAvatarPreview)} className="hidden" accept="image/*" />
              </div>
            </div>
          </div>
          <div className="grid gap-4">
             <div><label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">Название</label><input className="w-full bg-[#0b0a14] border border-white/10 rounded-xl px-4 py-3 font-bold text-white focus:outline-none focus:border-violet-500" value={name} onChange={(e) => setName(e.target.value)}/></div>
             <div>
               <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">Категория / Франшиза</label>
               <div className="relative">
                 <select value={franchise} onChange={(e) => setFranchise(e.target.value)} className="w-full bg-[#0b0a14] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-violet-500 appearance-none cursor-pointer">
                   {FRANCHISES.map(f => <option key={f} value={f}>{f}</option>)}
                 </select>
                 <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 rotate-90" size={16}/>
               </div>
             </div>
             <div><label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">Описание</label><textarea className="w-full bg-[#0b0a14] border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-300 focus:outline-none focus:border-violet-500 min-h-[80px] resize-none" value={desc} onChange={(e) => setDesc(e.target.value)}/></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Доступ</label>
                <div className="flex bg-[#0b0a14] rounded-xl p-1 border border-white/10">
                  <button onClick={() => setPrivacy('public')} className={`flex-1 py-2 rounded-lg text-xs font-bold ${privacy === 'public' ? 'bg-violet-500 text-white' : 'text-gray-500'}`}>PUB</button>
                  <button onClick={() => setPrivacy('private')} className={`flex-1 py-2 rounded-lg text-xs font-bold ${privacy === 'private' ? 'bg-amber-500 text-white' : 'text-gray-500'}`}>PRIV</button>
                </div>
             </div>
             <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Цвет</label>
                <div className="flex gap-2 items-center h-full">{GRADIENTS.slice(0,4).map((grad, i) => (<button key={i} className={`w-8 h-8 rounded-full bg-gradient-to-br ${grad} border-2 ${selectedGradient === grad ? 'border-white' : 'border-transparent opacity-40'}`} onClick={() => setSelectedGradient(grad)}/>))}</div>
             </div>
          </div>

           <div>
               <div className="flex justify-between items-end mb-2"><label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Системные Теги</label><span className="text-[10px] text-gray-600 font-mono">{tags.length}/3</span></div>
               <div className={`group flex flex-wrap items-center gap-2 p-3 rounded-xl border transition-all duration-300 min-h-[52px] cursor-text ${tags.length > 0 || tagInput ? 'bg-[#0b0a14] border-violet-500/50 shadow-[0_0_15px_rgba(139,92,246,0.1)]' : 'bg-[#0b0a14] border-white/10 hover:border-white/20'}`} onClick={() => document.getElementById('tag-input').focus()}>
                 {tags.map((tag, i) => (<span key={i} className="flex items-center gap-1.5 pl-3 pr-2 py-1.5 bg-violet-600/20 border border-violet-500/30 rounded-lg text-xs font-bold text-violet-200 animate-fade-in"><span className="opacity-50">#</span>{tag} <button onClick={(e) => { e.stopPropagation(); setTags(tags.filter(t => t !== tag)); }} className="p-0.5 hover:bg-violet-500/30 rounded-md transition-colors ml-1"><X size={12}/></button></span>))}
                 <div className="flex-1 min-w-[120px] flex items-center gap-2">{tags.length === 0 && !tagInput && <Hash size={14} className="text-gray-600" />}<input id="tag-input" className="bg-transparent text-sm text-white focus:outline-none placeholder:text-gray-600 w-full font-medium" placeholder={tags.length === 0 ? "RPG, Sci-Fi, Art..." : "Добавить..."} value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={handleAddTag} disabled={tags.length >= 3} autoComplete="off"/></div>
               </div>
               <div className="mt-2 flex items-center gap-2 text-[10px] text-gray-600"><span className="px-1.5 py-0.5 bg-white/5 rounded border border-white/5 font-mono">ENTER</span><span>чтобы зафиксировать тег</span></div>
            </div>

        </div>
        <div className="p-6 border-t border-white/5 bg-[#0b0a14]/50"><button onClick={handleSubmit} disabled={!name} className="w-full py-4 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 font-black tracking-wide text-white shadow-lg hover:brightness-110 disabled:opacity-50 flex items-center justify-center gap-2"><Zap size={20} fill="currentColor" /> {planetToEdit ? 'СОХРАНИТЬ' : 'СОЗДАТЬ СЕКТОР'}</button></div>
      </div>
    </div>
  );
};

const ContextMenu = ({ x, y, onClose, onEdit, onDelete, planetName }) => (
  <><div className="fixed inset-0 z-[999]" onClick={onClose} onContextMenu={(e) => { e.preventDefault(); onClose(); }}></div><div className="fixed z-[1000] bg-[#15141F] border border-white/10 rounded-xl shadow-2xl p-1 min-w-[180px] animate-fade-in" style={{ top: y, left: x }}><div className="px-3 py-2 border-b border-white/5 mb-1"><span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">{planetName}</span></div><button onClick={onEdit} className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-200 hover:bg-white/10 rounded-lg transition-colors text-left"><Edit size={14} className="text-violet-400"/> Настроить</button><button onClick={onDelete} className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded-lg transition-colors text-left font-medium"><Trash2 size={14}/> Уничтожить</button></div></>
);

const ChatContextMenu = ({ x, y, onClose, onAction, chat, isOwner }) => (
  <><div className="fixed inset-0 z-[999]" onClick={onClose} onContextMenu={(e) => { e.preventDefault(); onClose(); }}></div><div className="fixed z-[1000] bg-[#15141F] border border-white/10 rounded-xl shadow-2xl p-1 min-w-[200px] animate-fade-in" style={{ top: y, left: x }}><div className="px-3 py-2 border-b border-white/5 mb-1 flex items-center gap-2"><div className="w-4 h-4 rounded-full bg-violet-500 flex items-center justify-center text-[8px] font-bold">#</div><span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider truncate max-w-[120px]">{chat.name}</span></div><button onClick={() => onAction('read')} className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-200 hover:bg-white/10 rounded-lg transition-colors text-left"><CheckCircle2 size={14} className="text-green-400"/> Прочитано</button>{isOwner && <button onClick={() => onAction('edit')} className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-200 hover:bg-white/10 rounded-lg transition-colors text-left"><Pencil size={14} className="text-blue-400"/> Изменить</button>}<button onClick={() => onAction('leave')} className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-200 hover:bg-white/10 rounded-lg transition-colors text-left"><EyeOff size={14} className="text-gray-500"/> Скрыть</button>{isOwner && <div className="border-t border-white/5 mt-1 pt-1"><button onClick={() => onAction('delete')} className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded-lg transition-colors text-left"><Trash2 size={14}/> Удалить</button></div>}</div></>
);

export default function SpaceDashboard() {
  const router = useRouter();
  const [planets, setPlanets] = useState([]); 
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [stars, setStars] = useState([]);
  
  const [userHeader, setUserHeader] = useState({ name: 'Guest Unit', tag: 'Pilot Class', avatar: null });
  const [planetToEdit, setPlanetToEdit] = useState(null);
  const [contextMenu, setContextMenu] = useState({ visible: false, x: 0, y: 0, planet: null });
  const [globalChats, setGlobalChats] = useState([]);
  const [hubChat, setHubChat] = useState({ isOpen: false, planet: null, channelId: null });
  const [chatContextMenu, setChatContextMenu] = useState({ visible: false, x: 0, y: 0, chat: null, isOwner: false });

  useEffect(() => {
    setMounted(true);
    refreshData();
    const savedProfile = localStorage.getItem('amino-user-profile');
    if (savedProfile) { const p = JSON.parse(savedProfile); setUserHeader({ name: p.name, tag: p.tag, avatar: p.avatar }); }
    setStars(Array.from({ length: 40 }).map((_, i) => ({ id: i, left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, size: Math.random() * 2 + 1, duration: Math.random() * 5 + 3, delay: Math.random() * 5 })));
  }, []);

  const refreshData = () => {
    const saved = localStorage.getItem('my-amino-planets');
    if (saved) {
      const parsedPlanets = JSON.parse(saved);
      setPlanets(parsedPlanets);
      const allChats = [];
      parsedPlanets.forEach(p => {
        if (p.joined || p.role === 'Creator') {
          if (p.channels) {
            p.channels.forEach(ch => {
              allChats.push({ ...ch, planetName: p.name, planetImg: p.img, planetId: p.id, planetObj: p, isPlanetOwner: p.role === 'Creator' });
            });
          }
        }
      });
      setGlobalChats(allChats);
    }
  };

  // ОБНОВЛЕННЫЙ ХЕНДЛЕР С TRY-CATCH
  const handleCreateOrUpdatePlanet = (newPlanet) => {
    try {
      let updated;
      if (planets.some(p => p.id === newPlanet.id)) updated = planets.map(p => p.id === newPlanet.id ? newPlanet : p);
      else updated = [newPlanet, ...planets];
      
      // Попытка сохранить в localStorage
      localStorage.setItem('my-amino-planets', JSON.stringify(updated));
      
      // Если успех - обновляем стейт
      setPlanets(updated);
      refreshData();
      setPlanetToEdit(null);
    } catch (e) {
      if (e.name === 'QuotaExceededError') {
        alert("Память хранилища переполнена! Удалите старые данные или используйте картинки меньшего размера.");
      }
    }
  };

  const handleContextMenu = (e, planet) => { e.preventDefault(); setContextMenu({ visible: true, x: e.clientX, y: e.clientY, planet: planet }); };
  const handleDeleteFromContext = () => { if (contextMenu.planet && confirm(`Уничтожить ${contextMenu.planet.name}?`)) { const updated = planets.filter(p => p.id !== contextMenu.planet.id); setPlanets(updated); localStorage.setItem('my-amino-planets', JSON.stringify(updated)); refreshData(); } setContextMenu({ ...contextMenu, visible: false }); };
  const handleEditFromContext = () => { setPlanetToEdit(contextMenu.planet); setIsModalOpen(true); setContextMenu({ ...contextMenu, visible: false }); };
  const goToPlanet = (id) => router.push(`/planet?id=${id}`);
  const handleProfileUpdate = (newProfile) => setUserHeader({ name: newProfile.name, tag: newProfile.tag, avatar: newProfile.avatar });
  
  const openHubChat = (chat) => { setHubChat({ isOpen: true, planet: chat.planetObj, channelId: chat.id }); };
  const updatePlanetFromChat = (updates) => {
    const updatedPlanets = planets.map(p => p.id === hubChat.planet.id ? { ...p, ...updates } : p);
    setPlanets(updatedPlanets);
    localStorage.setItem('my-amino-planets', JSON.stringify(updatedPlanets));
    setHubChat(prev => ({ ...prev, planet: { ...prev.planet, ...updates } }));
    refreshData();
  };

  const handleChatContextMenu = (e, chat) => { e.preventDefault(); e.stopPropagation(); setChatContextMenu({ visible: true, x: e.clientX, y: e.clientY, chat: chat, isOwner: chat.isPlanetOwner }); };
  const handleChatAction = (action) => {
    const { chat, isOwner } = chatContextMenu;
    if (!chat) return;
    if (action === 'leave') setGlobalChats(prev => prev.filter(c => c.id !== chat.id));
    if (action === 'edit' && isOwner) { const newName = prompt("Новое название:", chat.name); if (newName) { const planet = planets.find(p => p.id === chat.planetId); if (planet) { const updatedChannels = planet.channels.map(c => c.id === chat.id ? { ...c, name: newName } : c); const updatedPlanets = planets.map(p => p.id === planet.id ? { ...planet, channels: updatedChannels } : p); setPlanets(updatedPlanets); localStorage.setItem('my-amino-planets', JSON.stringify(updatedPlanets)); refreshData(); } } }
    if (action === 'delete' && isOwner) { if (confirm("Удалить канал?")) { const planet = planets.find(p => p.id === chat.planetId); if (planet) { const updatedChannels = planet.channels.filter(c => c.id !== chat.id); const updatedPlanets = planets.map(p => p.id === planet.id ? { ...planet, channels: updatedChannels } : p); setPlanets(updatedPlanets); localStorage.setItem('my-amino-planets', JSON.stringify(updatedPlanets)); refreshData(); } } }
    setChatContextMenu({ ...chatContextMenu, visible: false });
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen text-white font-sans selection:bg-violet-500/30 overflow-x-hidden relative" onClick={() => { setContextMenu({ ...contextMenu, visible: false }); setChatContextMenu({...chatContextMenu, visible: false}); }}>
      <div className="fixed inset-0 pointer-events-none z-0 bg-[#020617]"><div className="absolute inset-0 bg-deep-space"></div><div className="absolute inset-0 bg-grid-white/[0.05] [mask-image:linear-gradient(to_bottom,white,transparent)]"></div><div className="absolute inset-0 bg-noise opacity-20 mix-blend-overlay"></div>{stars.map(star => (<div key={star.id} className="absolute rounded-full bg-white animate-pulse" style={{ left: star.left, top: star.top, width: star.size < 2 ? 1 : star.size + 'px', height: star.size < 2 ? 1 : star.size + 'px', opacity: Math.random() * 0.7 + 0.3, animationDuration: star.duration + 's', boxShadow: `0 0 ${star.size * 2}px rgba(255,255,255,0.8)` }}></div>))}<div className="absolute inset-0 bg-[radial-gradient(transparent_0%,#000_100%)]"></div></div>
      <div className="relative z-10 max-w-[1920px] mx-auto min-h-screen flex flex-col p-6 md:p-10">
        <header className="flex justify-between items-center mb-8 bg-[#15141F]/80 backdrop-blur-xl p-4 rounded-3xl border border-white/5 sticky top-4 z-50 shadow-2xl">
          <div className="flex items-center gap-4 cursor-pointer group" onClick={() => setIsProfileOpen(true)}><div className="relative w-10 h-10"><div className="relative w-full h-full rounded-full bg-black border border-white/10 p-0.5 overflow-hidden group-hover:border-violet-500 transition-colors">{userHeader.avatar ? <img src={userHeader.avatar} className="w-full h-full object-cover rounded-full"/> : <div className="w-full h-full flex items-center justify-center text-gray-400"><User size={18}/></div>}</div></div><div><h2 className="text-sm font-bold group-hover:text-violet-300 transition-colors">{userHeader.name}</h2><p className="text-[9px] text-gray-500 uppercase font-bold">{userHeader.tag}</p></div></div>
          <div className="flex items-center gap-3">
             <Link href="/search" className="flex items-center gap-2 bg-[#0b0a14] border border-white/10 rounded-xl px-4 py-2 text-gray-400 hover:text-white hover:border-violet-500/50 transition-all group"><Search size={16} /><span className="text-xs font-bold">Найти вселенную...</span><div className="w-px h-3 bg-white/10 mx-1"></div><span className="text-[10px] bg-white/10 px-1.5 rounded text-gray-500 group-hover:text-gray-300">CTRL+K</span></Link>
             <button className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 text-gray-300"><Globe size={18}/></button>
          </div>
        </header>

        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 lg:col-span-9">
            <div className="flex items-center gap-3 mb-6"><Sparkles className="text-violet-400" size={20}/><h2 className="text-xl font-bold tracking-tight">Моя Орбита</h2><div className="h-px bg-white/10 flex-1 ml-4"></div></div>
            <div className="flex gap-6 overflow-x-auto pb-8 pt-2 hide-scrollbar snap-x">
              <div onClick={() => { setPlanetToEdit(null); setIsModalOpen(true); }} className="flex-shrink-0 w-[220px] h-[320px] rounded-[24px] border-2 border-dashed border-white/10 flex flex-col items-center justify-center gap-4 text-gray-500 hover:border-violet-500 hover:text-violet-400 hover:bg-violet-500/5 transition-all cursor-pointer group snap-start bg-[#0b0a14]/50"><div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center group-hover:scale-110 group-hover:bg-violet-500 group-hover:text-white transition-all duration-300"><Plus size={28} /></div><span className="text-sm font-bold uppercase tracking-widest">Новый Сектор</span></div>
              {planets.map((planet) => (
                <div key={planet.id} onClick={() => goToPlanet(planet.id)} onContextMenu={(e) => handleContextMenu(e, planet)} className="group relative flex-shrink-0 w-[220px] h-[320px] rounded-[24px] overflow-hidden cursor-pointer bg-[#15141F] border border-white/5 shadow-lg snap-start hover:shadow-violet-900/20 hover:-translate-y-2 transition-all duration-300">
                  <div className="absolute inset-0 bg-gray-900">{planet.cover ? <img src={planet.cover} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500" /> : <div className={`w-full h-full bg-gradient-to-br ${planet.color} opacity-40`}></div>}</div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070A] via-[#05070A]/80 to-transparent"></div>
                  {planet.privacy === 'private' && <div className="absolute top-4 right-4 z-10 bg-black/60 backdrop-blur rounded-lg p-1.5 border border-white/10 text-amber-400"><Lock size={14}/></div>}
                  <div className="absolute inset-0 p-5 flex flex-col justify-end">
                    <div className="absolute top-5 left-5 w-12 h-12 rounded-xl overflow-hidden border-2 border-white/20 shadow-lg group-hover:scale-110 transition-transform duration-300"><img src={planet.img} className="w-full h-full object-cover" /></div>
                    <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <div className="flex gap-2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75"><span className="text-[9px] font-bold bg-white/10 px-2 py-0.5 rounded text-gray-300 truncate max-w-[100px]">{planet.franchise || "Original"}</span></div>
                      <h3 className="text-xl font-bold leading-tight mb-1 text-white">{planet.name}</h3>
                      <p className="text-xs text-gray-400 line-clamp-2 mb-3">{planet.desc}</p>
                      <div className="flex items-center justify-between pt-3 border-t border-white/10"><div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-500 uppercase tracking-widest"><Users size={12} className="text-violet-500"/>{planet.members}</div><div className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"><ChevronRight size={14} /></div></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-span-12 lg:col-span-3">
             <div className="sticky top-24 bg-[#15141F]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-5 h-[calc(100vh-140px)] flex flex-col shadow-2xl">
               <div className="flex items-center justify-between mb-4"><h3 className="text-sm font-bold text-gray-300 uppercase tracking-widest flex items-center gap-2"><MessageCircle size={16}/> Коммуникатор</h3><span className="bg-violet-500/20 text-violet-300 text-[10px] font-bold px-1.5 rounded">{globalChats.length}</span></div>
               <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3 pr-1">
                 {globalChats.length === 0 ? (<div className="text-center text-gray-600 text-xs py-10">Вступите в сообщества,<br/>чтобы видеть чаты.</div>) : (globalChats.map((chat, i) => (<div key={i} onClick={() => openHubChat(chat)} onContextMenu={(e) => handleChatContextMenu(e, chat)} className="group flex items-center gap-4 p-3 rounded-2xl hover:bg-white/5 cursor-pointer transition-all border border-transparent hover:border-white/5"><div className="relative flex-shrink-0"><div className="w-12 h-12 rounded-2xl bg-black overflow-hidden border border-white/10 group-hover:border-violet-500/50 transition-colors shadow-lg"><img src={chat.cover || chat.planetImg} className="w-full h-full object-cover"/></div><div className="absolute -bottom-1 -right-1 bg-[#15141F] rounded-full p-0.5"><div className="w-3 h-3 rounded-full bg-green-500 border-2 border-[#15141F]"></div></div></div><div className="flex-1 min-w-0"><div className="flex justify-between items-center mb-0.5"><div className="text-sm font-bold text-gray-200 truncate group-hover:text-white">{chat.name}</div><span className="text-[9px] text-gray-600">12:45</span></div><div className="text-[10px] text-gray-500 truncate flex items-center gap-1"><Globe size={10} className="text-gray-600"/> <span className="truncate">{chat.planetName}</span></div></div><ChevronRight size={12} className="text-gray-600 group-hover:text-white opacity-0 group-hover:opacity-100"/></div>)))}
               </div>
             </div>
          </div>
        </div>
      </div>
      
      {/* МОДАЛКА ГЛОБАЛЬНОГО ЧАТА */}
      {hubChat.isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 md:p-8">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setHubChat({ isOpen: false })}></div>
          <div className="relative w-full max-w-5xl h-[85vh] bg-[#0b0a14] rounded-[24px] overflow-hidden shadow-2xl border border-white/10 flex flex-col animate-fade-in-up">
            <div className="h-10 bg-[#15141F] flex items-center justify-between px-4 border-b border-white/5 select-none">
               <div className="flex items-center gap-2 opacity-50"><Globe size={12}/><span className="text-[10px] font-bold uppercase tracking-widest">Удаленное подключение: {hubChat.planet.name}</span></div>
               <button onClick={() => setHubChat({ isOpen: false })} className="p-1 hover:bg-red-500/20 hover:text-red-500 rounded transition-colors"><X size={16}/></button>
            </div>
            <div className="flex-1 overflow-hidden relative">
              <ChatModule planet={hubChat.planet} isOwner={hubChat.planet.role === 'Creator'} updatePlanetStorage={updatePlanetFromChat} initialChannelId={hubChat.channelId} activeCharacter={userHeader} isOverlay={true}/>
            </div>
          </div>
        </div>
      )}

      <CreateModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onCreate={handleCreateOrUpdatePlanet} planetToEdit={planetToEdit} />
      <UserProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} onUpdate={handleProfileUpdate} />
      {contextMenu.visible && <ContextMenu x={contextMenu.x} y={contextMenu.y} planetName={contextMenu.planet?.name} onClose={() => setContextMenu({ ...contextMenu, visible: false })} onEdit={handleEditFromContext} onDelete={handleDeleteFromContext} />}
      {chatContextMenu.visible && <ChatContextMenu x={chatContextMenu.x} y={chatContextMenu.y} chat={chatContextMenu.chat} isOwner={chatContextMenu.isOwner} onClose={() => setChatContextMenu({...chatContextMenu, visible: false})} onAction={handleChatAction} />}
    </div>
  );
}