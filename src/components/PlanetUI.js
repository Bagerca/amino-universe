"use client";
import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft, Users, MessageCircle, Star, Settings, Image as ImageIcon, 
  BarChart2, Hash, Zap, MoreHorizontal, Search, Send, Bell, Shield, 
  Info, Upload, Edit, Trash2, LogOut, CheckCircle2, X, ArrowUp, 
  ArrowDown, Save, Crown, Ban, Plus, Globe, Pencil, Palette, Wallpaper,
  User, Award, Activity, UserPlus, Lock, Clock, LayoutTemplate
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

// --- УТИЛИТА СЖАТИЯ ---
const compressImage = (file) => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 800;
        const scaleSize = MAX_WIDTH / img.width;
        const width = (scaleSize < 1) ? MAX_WIDTH : img.width;
        const height = (scaleSize < 1) ? img.height * scaleSize : img.height;
        canvas.width = width; canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.7)); 
      };
    };
  });
};

// ... (CharacterSelector, MyCommunityProfile, CommunitySidebar, ChannelEditModal, ChatModule, PostItem, CreatePostWidget, TabContent, PreviewMode остаются без изменений) ...

// ВАЖНО: Вставь сюда все эти компоненты. Я не буду их дублировать, так как они огромные. 
// Используй те же компоненты, что я скинул в ПРОШЛОМ сообщении.
// Изменился только компонент настроек внутри PlanetUI.

/* === ПРОПУСК КОДА: ВСТАВЬ СЮДА ВСЕ КОМПОНЕНТЫ ИЗ ПРОШЛОГО ОТВЕТА (ChatModule, и т.д.) === */
// ... (Вставка) ...

// Я приведу обновленный PlanetUI и его модалку настроек, так как там изменения

const CharacterSelector = ({ isOpen, onClose, onSelect }) => { const [characters, setCharacters] = useState([]); useEffect(() => { const saved = localStorage.getItem('amino-characters'); if (saved) setCharacters(JSON.parse(saved)); else { setCharacters([{ id: 'default', name: 'Guest Unit', tag: 'Novice', avatar: null }]); } }, [isOpen]); if (!isOpen) return null; return ( <div className="fixed inset-0 z-[150] flex items-center justify-center p-4"> <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose}></div> <div className="relative w-full max-w-md bg-[#15141F] border border-white/10 rounded-[32px] overflow-hidden shadow-2xl animate-fade-in-up"> <div className="p-6 text-center border-b border-white/5"> <h3 className="text-xl font-black text-white mb-1">Выберите Личность</h3> <p className="text-sm text-gray-500">Кем вы будете в этом секторе?</p> </div> <div className="p-4 space-y-2 max-h-[400px] overflow-y-auto custom-scrollbar"> {characters.map(char => ( <div key={char.id} onClick={() => onSelect(char)} className="flex items-center gap-4 p-3 rounded-2xl border border-white/5 hover:border-violet-500/50 hover:bg-white/5 cursor-pointer transition-all group"> <div className="w-12 h-12 rounded-xl bg-black overflow-hidden flex-shrink-0"> {char.avatar ? <img src={char.avatar} className="w-full h-full object-cover"/> : <div className="w-full h-full flex items-center justify-center text-gray-500"><User size={20}/></div>} </div> <div className="text-left"> <div className="font-bold text-white group-hover:text-violet-300 transition-colors">{char.name}</div> <div className="text-xs text-gray-500">{char.tag}</div> </div> <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity"> <CheckCircle2 className="text-violet-500" size={20}/> </div> </div> ))} </div> <div className="p-4 border-t border-white/5 bg-[#0b0a14]/30 text-center"> <Link href="/" className="text-xs font-bold text-gray-500 hover:text-white transition-colors">СОЗДАТЬ НОВОГО ПЕРСОНАЖА В ПРОФИЛЕ</Link> </div> </div> </div> ); };

const MyCommunityProfile = ({ character, isOwner }) => { const level = 0; const xp = 0; const followers = 0; const following = 0; return ( <div className="bg-[#15141F]/50 backdrop-blur-xl border border-white/5 rounded-2xl p-5 relative overflow-hidden group"> <div className="absolute inset-0 bg-gradient-to-b from-violet-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div> <div className="flex items-center gap-4 mb-4 relative z-10"> <div className="w-14 h-14 rounded-2xl bg-black p-0.5 border border-white/10 shadow-lg"> <div className="w-full h-full rounded-[14px] overflow-hidden"> {character?.avatar ? <img src={character.avatar} className="w-full h-full object-cover"/> : <div className="w-full h-full flex items-center justify-center bg-[#1F1D2B]"><User size={24} className="text-gray-500"/></div>} </div> </div> <div className="flex-1 min-w-0"> <h3 className="text-lg font-black text-white truncate">{character?.name || 'Guest'}</h3> <div className="flex items-center gap-2"> <span className="text-[10px] font-bold bg-white/10 px-2 py-0.5 rounded text-gray-300 border border-white/5">{character?.tag || 'Novice'}</span> {isOwner && <span className="text-[10px] font-black text-amber-400 flex items-center gap-1"><Crown size={10} fill="currentColor"/> OWNER</span>} </div> </div> </div> <div className="mb-4 relative z-10"> <div className="flex justify-between text-[10px] font-bold text-gray-400 mb-1"> <span>LVL {level}</span> <span>{xp}/100 XP</span> </div> <div className="h-2 w-full bg-black/50 rounded-full overflow-hidden border border-white/5"> <div className="h-full bg-gray-800" style={{width: `${xp}%`}}></div> </div> </div> <div className="flex justify-between border-t border-white/5 pt-4 relative z-10"> <div className="text-center flex-1 border-r border-white/5"> <div className="text-sm font-black text-white">{followers}</div> <div className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">Подписчики</div> </div> <div className="text-center flex-1"> <div className="text-sm font-black text-white">{following}</div> <div className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">Подписки</div> </div> </div> </div> ); };

const CommunitySidebar = ({ planet, activeCharacter, isOwner, joinRequests, onApprove, onReject }) => { const ownerProfile = isOwner ? activeCharacter : { name: 'Creator', tag: 'Admin', avatar: `https://api.dicebear.com/9.x/avataaars/svg?seed=${planet.name}creator` }; return ( <div className="space-y-6"> {activeCharacter && <MyCommunityProfile character={activeCharacter} isOwner={isOwner} />} {isOwner && joinRequests && joinRequests.length > 0 && ( <div className="bg-[#15141F] border border-amber-500/30 rounded-2xl p-5 shadow-lg shadow-amber-900/10 animate-fade-in"> <h3 className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-3 flex items-center gap-2"><Clock size={14}/> Заявки на вступление</h3> <div className="space-y-3"> {joinRequests.map((req, i) => ( <div key={i} className="flex items-center justify-between p-2 bg-black/40 rounded-xl border border-white/5"> <div className="flex items-center gap-2"> <div className="w-8 h-8 rounded-lg bg-gray-800 overflow-hidden">{req.avatar ? <img src={req.avatar} className="w-full h-full object-cover"/> : <div className="p-1"><User size={20}/></div>}</div> <div className="text-sm font-bold text-white">{req.name}</div> </div> <div className="flex gap-1"> <button onClick={() => onApprove(req)} className="p-1.5 bg-green-500/20 text-green-400 rounded hover:bg-green-500 hover:text-white transition-colors"><CheckCircle2 size={16}/></button> <button onClick={() => onReject(req)} className="p-1.5 bg-red-500/20 text-red-400 rounded hover:bg-red-500 hover:text-white transition-colors"><X size={16}/></button> </div> </div> ))} </div> </div> )} <div className="bg-[#15141F]/50 backdrop-blur-xl border border-white/5 rounded-2xl p-5"> <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 flex items-center gap-2"><Info size={14}/> О системе</h3> <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap mb-4">{planet.desc}</p> <div className="flex items-center gap-4 text-xs font-bold text-gray-400 border-t border-white/5 pt-4"><div className="flex items-center gap-1.5"><Users size={14} className="text-violet-400"/> {planet.members}</div><div className="flex items-center gap-1.5"><Zap size={14} className="text-green-400"/> Online</div></div> </div> <div className="bg-[#15141F]/50 backdrop-blur-xl border border-white/5 rounded-2xl p-5"> <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2"><Shield size={14}/> Команда</h3> <div className="space-y-4"> <div className="flex items-center justify-between group cursor-pointer"> <div className="flex items-center gap-3"><div className="relative"><div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-400 to-orange-600 p-[1px]"><div className="w-full h-full rounded-[10px] bg-black overflow-hidden">{ownerProfile?.avatar ? <img src={ownerProfile.avatar} className="w-full h-full object-cover"/> : <div className="w-full h-full flex items-center justify-center bg-gray-800"><User size={16}/></div>}</div></div><div className="absolute -bottom-1 -right-1 bg-black rounded-full p-0.5"><div className="bg-green-500 w-2 h-2 rounded-full border border-black"></div></div></div><div><div className="text-sm font-bold text-white flex items-center gap-1">{ownerProfile?.name} <Crown size={10} className="text-amber-400 fill-amber-400"/></div><div className="flex items-center gap-2"><span className="text-[9px] text-amber-500 uppercase font-black tracking-wider">Владелец</span><span className="text-[9px] bg-white/10 px-1 rounded text-gray-400">LVL 0</span></div></div></div> </div> <div className="flex items-center justify-between group cursor-pointer opacity-80 hover:opacity-100"> <div className="flex items-center gap-3"><div className="relative"><div className="w-10 h-10 rounded-xl bg-gray-800 border border-white/10 overflow-hidden flex items-center justify-center"><span className="text-[10px] font-bold text-gray-500">SYS</span></div></div><div><div className="text-sm font-bold text-white">System_Bot</div><div className="flex items-center gap-2"><span className="text-[9px] text-gray-500 uppercase font-black tracking-wider">AI Core</span></div></div></div> </div> {!isOwner && activeCharacter && ( <div className="flex items-center justify-between group cursor-pointer opacity-80 hover:opacity-100"> <div className="flex items-center gap-3"><div className="relative"><div className="w-10 h-10 rounded-xl bg-gray-800 border border-white/10 overflow-hidden">{activeCharacter.avatar ? <img src={activeCharacter.avatar} className="w-full h-full object-cover"/> : <div className="flex items-center justify-center h-full text-gray-500"><User size={16}/></div>}</div></div><div><div className="text-sm font-bold text-white">{activeCharacter.name} (Вы)</div><div className="flex items-center gap-2"><span className="text-[9px] text-gray-500 uppercase font-black tracking-wider">{activeCharacter.tag}</span><span className="text-[9px] bg-white/10 px-1 rounded text-gray-400">LVL 0</span></div></div></div> </div> )} </div> </div> </div> ); };

const ChannelEditModal = ({ channel, isOpen, onClose, onSave }) => { const [name, setName] = useState(''); const [desc, setDesc] = useState(''); const [cover, setCover] = useState(null); const [wallpaper, setWallpaper] = useState(null); const [wallpaperType, setWallpaperType] = useState('color'); const coverInputRef = useRef(null); const wallpaperInputRef = useRef(null); useEffect(() => { if (channel && isOpen) { setName(channel.name); setDesc(channel.desc); setCover(channel.cover); setWallpaper(channel.wallpaper || '#0b0a14'); setWallpaperType(channel.wallpaperType || 'color'); } }, [channel, isOpen]); if (!isOpen) return null; const handleCoverFile = async (e) => { const file = e.target.files[0]; if (file) setCover(await compressImage(file)); }; const handleWallpaperFile = async (e) => { const file = e.target.files[0]; if (file) { setWallpaper(await compressImage(file)); setWallpaperType('image'); } }; const handleSave = () => { onSave({ ...channel, name, desc, cover, wallpaper, wallpaperType }); onClose(); }; return ( <div className="fixed inset-0 z-[120] flex items-center justify-center p-4"> <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div> <div className="relative w-full max-w-md bg-[#15141F] border border-white/10 rounded-[32px] overflow-hidden shadow-2xl animate-fade-in-up flex flex-col max-h-[90vh]"> <div className="flex justify-between items-center p-6 border-b border-white/5 bg-[#0b0a14]/50"><h3 className="font-bold text-lg text-white">Настройка Канала</h3><button onClick={onClose}><X size={20} className="text-gray-500 hover:text-white"/></button></div> <div className="p-6 space-y-6 overflow-y-auto custom-scrollbar"> <div className="space-y-2"><label className="text-[10px] font-bold text-gray-500 uppercase">Обложка</label><div onClick={() => coverInputRef.current.click()} className="h-24 rounded-xl bg-black border border-white/10 overflow-hidden relative group cursor-pointer"><img src={cover || `https://api.dicebear.com/9.x/shapes/svg?seed=${channel?.id}`} className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity"/><div className="absolute inset-0 flex items-center justify-center"><span className="flex items-center gap-2 text-xs font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity"><Upload size={14}/> Сменить</span></div><input type="file" ref={coverInputRef} onChange={handleCoverFile} className="hidden" accept="image/*"/></div></div> <div className="space-y-3"><label className="text-[10px] font-bold text-gray-500 uppercase flex items-center gap-2"><Wallpaper size={12}/> Фон Чата</label><div className="flex gap-2 mb-2"><button onClick={() => setWallpaperType('color')} className={`flex-1 py-2 text-xs font-bold rounded-lg transition-colors ${wallpaperType === 'color' ? 'bg-white text-black' : 'bg-white/5 text-gray-400'}`}>Цвет</button><button onClick={() => setWallpaperType('image')} className={`flex-1 py-2 text-xs font-bold rounded-lg transition-colors ${wallpaperType === 'image' ? 'bg-white text-black' : 'bg-white/5 text-gray-400'}`}>Картинка</button></div>{wallpaperType === 'color' ? (<div className="flex gap-2">{['#0b0a14', '#1a1625', '#0f172a', '#171010', '#052e16'].map(c => (<button key={c} onClick={() => setWallpaper(c)} className={`w-8 h-8 rounded-full border-2 ${wallpaper === c ? 'border-white' : 'border-transparent'}`} style={{background: c}}></button>))}</div>) : (<div onClick={() => wallpaperInputRef.current.click()} className="h-20 rounded-xl bg-black border border-white/10 overflow-hidden relative group cursor-pointer">{wallpaper && wallpaper.startsWith('data:') ? <img src={wallpaper} className="w-full h-full object-cover opacity-60"/> : <div className="w-full h-full flex items-center justify-center text-gray-600"><ImageIcon size={20}/></div>}<div className="absolute inset-0 flex items-center justify-center"><span className="text-xs font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity">Загрузить</span></div><input type="file" ref={wallpaperInputRef} onChange={handleWallpaperFile} className="hidden" accept="image/*"/></div>)}</div> <div className="space-y-4"><div><label className="text-[10px] font-bold text-gray-500 uppercase mb-1 block">Название</label><input value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-[#0b0a14] border border-white/10 rounded-lg px-3 py-2 text-white font-bold text-sm focus:outline-none focus:border-violet-500"/></div><div><label className="text-[10px] font-bold text-gray-500 uppercase mb-1 block">Описание</label><textarea value={desc} onChange={(e) => setDesc(e.target.value)} className="w-full bg-[#0b0a14] border border-white/10 rounded-lg px-3 py-2 text-sm text-gray-300 focus:outline-none focus:border-violet-500 min-h-[60px] resize-none"/></div></div> <button onClick={handleSave} className="w-full py-3 bg-white text-black font-black rounded-xl hover:bg-violet-300 transition-all flex items-center justify-center gap-2"><Save size={16} /> СОХРАНИТЬ</button> </div> </div> </div> ); };

export const ChatModule = ({ planet, isOwner, updatePlanetStorage, activeCharacter, initialChannelId = null, isOverlay = false }) => {
    // (Код ChatModule - без изменений, но убедись что он есть)
    const [activeChannelId, setActiveChannelId] = useState(initialChannelId); const [input, setInput] = useState(''); const scrollRef = useRef(null); const [editingChannel, setEditingChannel] = useState(null); const [isEditModalOpen, setIsEditModalOpen] = useState(false); const [showChannelMenu, setShowChannelMenu] = useState(false);
    const channels = planet.channels || [{ id: 'main', name: 'Общий Зал', desc: 'Главное лобби', cover: null }]; const [messages, setMessages] = useState({});
    useEffect(() => { if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight; }, [messages, activeChannelId]);
    const createChannel = () => { const name = prompt("Название нового канала:"); if (!name) return; const newChannel = { id: `chan_${Date.now()}`, name: name, desc: "Открытый канал связи", cover: `https://api.dicebear.com/9.x/shapes/svg?seed=${name}_${Date.now()}` }; const updatedChannels = [...channels, newChannel]; updatePlanetStorage({ channels: updatedChannels }); };
    const deleteActiveChannel = () => { if (confirm("Удалить этот канал и всю переписку?")) { const updatedChannels = channels.filter(c => c.id !== activeChannelId); updatePlanetStorage({ channels: updatedChannels }); setActiveChannelId(null); setShowChannelMenu(false); } };
    const openEditActiveChannel = () => { setEditingChannel(channels.find(c => c.id === activeChannelId)); setIsEditModalOpen(true); setShowChannelMenu(false); };
    const saveChannelChanges = (updatedChannel) => { const updatedChannels = channels.map(c => c.id === updatedChannel.id ? updatedChannel : c); updatePlanetStorage({ channels: updatedChannels }); };
    const sendMessage = (e) => { e.preventDefault(); if (!input.trim()) return; const user = activeCharacter || { name: 'Guest', avatar: null }; const newMessage = { id: Date.now(), user: user.name, avatar: user.avatar, text: input, role: isOwner ? 'Creator' : 'Member', time: Date.now(), isMe: true }; setMessages(prev => ({ ...prev, [activeChannelId]: [...(prev[activeChannelId] || []), newMessage] })); setInput(''); };
    const activeChannel = channels.find(c => c.id === activeChannelId); const currentMessages = messages[activeChannelId] || []; const chatBackgroundStyle = activeChannel ? { background: activeChannel.wallpaperType === 'image' ? `url(${activeChannel.wallpaper})` : (activeChannel.wallpaper || 'rgba(11, 10, 20, 0.3)'), backgroundSize: 'cover', backgroundPosition: 'center' } : {};
    return (<div className={`bg-[#15141F] flex flex-col h-full overflow-hidden ${isOverlay ? '' : 'border border-white/5 rounded-2xl shadow-2xl min-h-[600px]'}`}>{!activeChannelId ? (<div className="p-6"><div className="flex justify-between items-center mb-6"><h3 className="text-lg font-bold text-white flex items-center gap-2"><MessageCircle size={20} className="text-violet-500"/> Публичные Каналы</h3>{isOwner && <button onClick={createChannel} className="px-4 py-2 bg-white text-black text-xs font-bold rounded-lg hover:scale-105 transition-transform flex items-center gap-2"><Plus size={14}/> СОЗДАТЬ</button>}</div><div className="grid grid-cols-1 sm:grid-cols-2 gap-4">{channels.map(channel => (<div key={channel.id} onClick={() => setActiveChannelId(channel.id)} className="group relative h-32 rounded-xl overflow-hidden cursor-pointer border border-white/5 hover:border-violet-500/50 transition-all shadow-lg"><div className="absolute inset-0 bg-gray-900"><img src={channel.cover || `https://api.dicebear.com/9.x/shapes/svg?seed=${channel.id}`} className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"/></div><div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div><div className="absolute bottom-0 left-0 right-0 p-4"><h4 className="text-lg font-bold text-white leading-none mb-1">{channel.name}</h4><p className="text-xs text-gray-400 line-clamp-1">{channel.desc}</p></div><div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 backdrop-blur rounded-full p-2 border border-white/20 pointer-events-none"><ArrowLeft className="rotate-180 text-white" size={20} /></div></div>))}</div></div>) : (<div className="flex-1 flex flex-col h-full bg-[#0b0a14]" style={{position: 'relative'}}><div className="absolute inset-0 z-0" style={chatBackgroundStyle}><div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div></div><div className="h-16 border-b border-white/10 flex items-center px-4 justify-between bg-[#15141F]/90 backdrop-blur-md shadow-md z-10 relative"><div className="flex items-center gap-3"><button onClick={() => setActiveChannelId(null)} className="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors"><ArrowLeft size={20}/></button><div className="w-10 h-10 rounded-lg overflow-hidden border border-white/10"><img src={activeChannel.cover || `https://api.dicebear.com/9.x/shapes/svg?seed=${activeChannel.id}`} className="w-full h-full object-cover"/></div><div><h4 className="font-bold text-white text-sm">{activeChannel.name}</h4><div className="flex items-center gap-1 text-[10px] text-green-400"><div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div> Online</div></div></div>{isOwner && (<div className="relative"><button onClick={() => setShowChannelMenu(!showChannelMenu)} className="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors"><MoreHorizontal size={20}/></button>{showChannelMenu && (<><div className="fixed inset-0 z-40" onClick={() => setShowChannelMenu(false)}></div><div className="absolute right-0 top-full mt-2 w-48 bg-[#15141F] border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden py-1"><button onClick={openEditActiveChannel} className="w-full text-left px-4 py-3 text-sm text-white hover:bg-white/10 flex items-center gap-2 border-b border-white/5"><Settings size={14}/> Настроить</button><button onClick={deleteActiveChannel} className="w-full text-left px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 flex items-center gap-2"><Trash2 size={14}/> Удалить</button></div></>)}</div>)}</div><div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar relative z-0" ref={scrollRef}>{currentMessages.length === 0 ? (<div className="h-full flex flex-col items-center justify-center text-gray-400 opacity-70"><MessageCircle size={48} className="mb-4"/><p className="text-sm">Канал открыт.</p></div>) : (currentMessages.map((msg) => (<div key={msg.id} className={`flex gap-3 ${msg.isMe ? 'flex-row-reverse' : ''} group animate-fade-in`}><div className="w-8 h-8 rounded-full bg-black flex-shrink-0 overflow-hidden border border-white/10 mt-1">{msg.avatar ? <img src={msg.avatar} className="w-full h-full object-cover"/> : <div className="w-full h-full flex items-center justify-center text-[10px] font-bold text-gray-500">{msg.user[0]}</div>}</div><div className={`flex flex-col max-w-[75%] ${msg.isMe ? 'items-end' : 'items-start'}`}><div className="flex items-center gap-2 mb-1 px-1"><span className={`text-[10px] font-bold ${msg.role === 'Creator' ? 'text-amber-400' : 'text-gray-300'}`}>{msg.user}</span></div><div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.isMe ? 'bg-violet-600 text-white rounded-tr-none' : 'bg-[#252433]/90 text-gray-200 rounded-tl-none border border-white/10 backdrop-blur-sm'}`}>{msg.text}</div></div></div>)))}</div><div className="p-4 bg-[#15141F]/90 backdrop-blur-md border-t border-white/10 relative z-10"><form onSubmit={sendMessage} className="relative flex items-center gap-2 bg-[#0b0a14] rounded-xl p-2 border border-white/10 focus-within:border-violet-500/50 transition-colors"><button type="button" className="p-2 text-gray-500 hover:text-white transition-colors"><Plus size={20}/></button><input value={input} onChange={(e) => setInput(e.target.value)} placeholder={`Сообщение от ${activeCharacter ? activeCharacter.name : 'Guest'}...`} className="flex-1 bg-transparent text-sm text-white placeholder:text-gray-600 outline-none px-2" autoFocus /><button type="submit" className={`p-2 rounded-lg transition-all ${input.trim() ? 'bg-violet-600 text-white shadow-lg' : 'bg-white/5 text-gray-500'}`}><Send size={18}/></button></form></div></div>)}<ChannelEditModal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} channel={editingChannel} onSave={saveChannelChanges} /></div>);
};

const PostItem = ({ post, isOwner, onDelete }) => {
    // (Код PostItem без изменений)
    const [showMenu, setShowMenu] = useState(false); const canDelete = isOwner || post.authorId === 'me';
    return (<div className="bg-[#15141F] rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all animate-fade-in group"><div className="flex items-start justify-between mb-4"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-full bg-black border border-white/10 overflow-hidden"><img src={post.authorAvatar} className="w-full h-full object-cover"/></div><div><div className="flex items-center gap-2"><span className="block text-sm font-bold text-white">{post.authorName}</span>{post.authorRole === 'Creator' && <Crown size={12} className="text-amber-400 fill-amber-400"/>}{post.isSystem && <Shield size={12} className="text-violet-400 fill-violet-400"/>}</div><span className="block text-[10px] text-gray-500">{new Date(post.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span></div></div>{canDelete && (<div className="relative"><button onClick={() => setShowMenu(!showMenu)} className="text-gray-600 hover:text-white transition-colors p-1"><MoreHorizontal size={20}/></button>{showMenu && (<><div className="fixed inset-0 z-40" onClick={() => setShowMenu(false)}></div><div className="absolute right-0 top-full mt-2 w-40 bg-[#0b0a14] border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden py-1"><button onClick={() => onDelete(post.id)} className="w-full text-left px-4 py-2.5 text-xs font-bold text-red-500 hover:bg-red-500/10 flex items-center gap-2"><Trash2 size={14}/> Удалить</button></div></>)}</div>)}</div><div className="text-gray-200 text-sm whitespace-pre-wrap leading-relaxed mb-4">{post.content}</div>{post.image && <div className="mb-4 rounded-xl overflow-hidden border border-white/5"><img src={post.image} className="w-full object-cover max-h-[400px]" /></div>}<div className="flex gap-4 pt-4 border-t border-white/5"><button className="flex items-center gap-2 text-gray-500 hover:text-pink-500 transition-colors text-xs font-bold hover:bg-pink-500/10 px-2 py-1 rounded"><Star size={16}/> {post.likes || 0}</button><button className="flex items-center gap-2 text-gray-500 hover:text-cyan-400 transition-colors text-xs font-bold hover:bg-cyan-500/10 px-2 py-1 rounded"><MessageCircle size={16}/> Комментарии</button></div></div>);
};

const CreatePostWidget = ({ onPost, activeCharacter }) => {
    // (Код CreatePostWidget без изменений)
    const [text, setText] = useState(''); const [image, setImage] = useState(null); const fileInputRef = useRef(null);
    const handleImage = async (e) => { const file = e.target.files[0]; if (file) { const compressed = await compressImage(file); setImage(compressed); } };
    const submit = () => { if (!text.trim() && !image) return; onPost({ text, image }); setText(''); setImage(null); };
    return (<div className="bg-[#15141F] rounded-2xl p-4 border border-white/5 mb-6"><div className="flex gap-4"><div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex-shrink-0 border border-white/10 overflow-hidden">{activeCharacter?.avatar ? <img src={activeCharacter.avatar} className="w-full h-full object-cover"/> : null}</div><div className="flex-1"><textarea value={text} onChange={(e) => setText(e.target.value)} placeholder={`Что нового, ${activeCharacter ? activeCharacter.name : 'гость'}?`} className="w-full bg-transparent text-sm text-white placeholder:text-gray-600 outline-none resize-none min-h-[40px]"/>{image && <div className="relative mt-2 w-fit"><img src={image} className="h-32 rounded-lg border border-white/10"/><button onClick={() => setImage(null)} className="absolute top-1 right-1 bg-black/50 rounded-full p-1 text-white hover:bg-red-500"><X size={12}/></button></div>}<div className="flex justify-between items-center mt-3 pt-3 border-t border-white/5"><button onClick={() => fileInputRef.current.click()} className="text-gray-500 hover:text-violet-400 transition-colors flex items-center gap-2 text-xs font-bold"><ImageIcon size={16}/> Медиа<input type="file" ref={fileInputRef} onChange={handleImage} className="hidden" accept="image/*"/></button><button onClick={submit} disabled={!text.trim() && !image} className="bg-white text-black px-4 py-1.5 rounded-lg text-xs font-black hover:bg-violet-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">ОПУБЛИКОВАТЬ</button></div></div></div></div>);
};

const TabContent = ({ tab, planet, posts, isOwner, onCreatePost, onDeletePost, updatePlanetStorage, activeCharacter }) => {
  if (tab === 'posts') {
    return (
      <div className="space-y-6 animate-fade-in">
        <CreatePostWidget onPost={onCreatePost} activeCharacter={activeCharacter} />
        {posts.map(post => <PostItem key={post.id} post={post} isOwner={isOwner} onDelete={onDeletePost}/>)}
        {posts.length === 0 && <div className="text-center py-10 text-gray-500">Лента пуста</div>}
      </div>
    );
  }
  if (tab === 'chats') return <ChatModule planet={planet} isOwner={isOwner} updatePlanetStorage={updatePlanetStorage} activeCharacter={activeCharacter} />;
  if (tab === 'gallery') return <div className="text-gray-500 text-center py-20">Галерея пуста</div>;
  if (tab === 'polls') return <div className="text-gray-500 text-center py-20">Опросов нет</div>;
  return null;
};

// --- PREVIEW MODE ---
const PreviewMode = ({ planet, onJoin, onRequest, onSelectCharacter }) => {
  const [isSelectorOpen, setIsSelectorOpen] = useState(false);
  const [hasRequested, setHasRequested] = useState(false);

  useEffect(() => {
     // В реальном приложении мы бы проверили planet.joinRequests на наличие ID юзера
  }, [planet]);

  const handleAction = () => {
    if (planet.privacy === 'private') {
      onRequest();
      setHasRequested(true);
    } else {
      setIsSelectorOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#05070A] text-white flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 z-0">{planet.banner ? <img src={planet.banner} className="w-full h-full object-cover opacity-30 blur-md scale-110" /> : <div className={`w-full h-full bg-gradient-to-br ${planet.color} opacity-20`}></div>}<div className="absolute inset-0 bg-gradient-to-t from-[#05070A] to-transparent"></div></div>
      
      <div className="relative z-10 p-8 max-w-2xl w-full bg-[#15141F]/80 backdrop-blur-2xl border border-white/10 rounded-[40px] shadow-2xl text-center">
        <div className="w-24 h-24 rounded-2xl bg-black mx-auto -mt-20 mb-6 border-4 border-[#15141F] shadow-lg overflow-hidden"><img src={planet.img} className="w-full h-full object-cover" /></div>
        <h1 className="text-3xl font-black mb-2">{planet.name}</h1>
        <div className="flex justify-center gap-3 mb-6">
          <span className="px-3 py-1 bg-white/5 rounded-full text-xs font-bold text-violet-300">{planet.members} участников</span>
          {planet.privacy === 'private' && <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-xs font-bold text-amber-400 flex items-center gap-1"><Lock size={12}/> ЗАКРЫТЫЙ СЕКТОР</span>}
        </div>
        <p className="text-gray-300 mb-8">{planet.desc}</p>
        
        <div className="flex gap-4 justify-center">
          <Link href="/" className="px-6 py-3 rounded-xl border border-white/10 hover:bg-white/5 font-bold">Назад</Link>
          
          {planet.privacy === 'private' ? (
             <button 
               onClick={handleAction} 
               disabled={hasRequested}
               className={`px-8 py-3 rounded-xl font-black transition-all flex items-center gap-2 ${hasRequested ? 'bg-gray-700 text-gray-400 cursor-not-allowed' : 'bg-white text-black hover:scale-105'}`}
             >
               {hasRequested ? <><Clock size={16}/> ЗАЯВКА ОТПРАВЛЕНА</> : 'ПОДАТЬ ЗАЯВКУ'}
             </button>
          ) : (
             <button onClick={handleAction} className="px-8 py-3 rounded-xl bg-white text-black font-black hover:scale-105 transition-transform">ВСТУПИТЬ</button>
          )}
        </div>
      </div>
      
      <CharacterSelector isOpen={isSelectorOpen} onClose={() => setIsSelectorOpen(false)} onSelect={(char) => onJoin(char)} />
    </div>
  );
};

// --- FULL UI MODE (ОБНОВЛЕННЫЙ) ---
const FullMode = ({ planet, isOwner, activeTab, setActiveTab, menuOrder, modules, ALL_TABS_CONFIG, setIsSettingsOpen, posts, onCreatePost, onDeletePost, updatePlanetStorage, activeCharacter, joinRequests, onApproveRequest, onRejectRequest }) => {
  return (
    <div className="min-h-screen bg-[#05070A] text-white font-sans selection:bg-violet-500/30">
      <div className="relative h-48 md:h-64 w-full overflow-hidden">
        {planet.banner ? <img src={planet.banner} className="w-full h-full object-cover" /> : <div className={`w-full h-full bg-gradient-to-br ${planet.color}`}></div>}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#05070A]"></div>
        <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-20">
           <Link href="/" className="p-2 bg-black/40 backdrop-blur rounded-full hover:bg-white/20 transition-all text-white"><ArrowLeft size={20}/></Link>
           <div className="flex gap-2">
             <button className="p-2 bg-black/40 backdrop-blur rounded-full hover:bg-white/20 text-white"><Search size={20}/></button>
             <button className="p-2 bg-black/40 backdrop-blur rounded-full hover:bg-white/20 text-white"><Bell size={20}/></button>
             {isOwner && <button onClick={() => setIsSettingsOpen(true)} className="px-4 py-2 bg-violet-600/90 backdrop-blur rounded-full hover:bg-violet-500 text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-violet-900/50"><Settings size={14} /> НАСТРОЙКИ</button>}
           </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 px-6 pb-6 pt-20 bg-gradient-to-t from-[#05070A] to-transparent flex items-end gap-6">
           <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl border-4 border-[#05070A] bg-[#05070A] shadow-2xl overflow-hidden flex-shrink-0"><img src={planet.img} className="w-full h-full object-cover" /></div>
           <div className="flex-1 pb-1 min-w-0">
             <h1 className="text-2xl md:text-4xl font-black text-white leading-none mb-2 drop-shadow-lg truncate">{planet.name}</h1>
             <div className="flex items-center gap-3 text-xs font-bold text-gray-400">
               <span className="text-white flex items-center gap-1"><Users size={14} className="text-green-400"/> {planet.members}</span>
               {planet.privacy === 'private' && <span className="text-amber-400 flex items-center gap-1"><Lock size={12}/> CLOSED</span>}
               <span className="w-1 h-1 rounded-full bg-gray-600"></span>
               <span>ID: {planet.id.slice(-4)}</span>
             </div>
           </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            <div className="sticky top-4 z-30 mb-6">
              <div className="bg-[#15141F]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-1.5 flex gap-1 shadow-2xl overflow-x-auto no-scrollbar">
                {menuOrder.map(tabId => {
                  if (!modules[tabId]) return null;
                  const info = ALL_TABS_CONFIG[tabId];
                  return <button key={tabId} onClick={() => setActiveTab(tabId)} className={`flex-1 min-w-[80px] py-2.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${activeTab === tabId ? 'bg-white text-black shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}><info.icon size={16}/> {info.label}</button>
                })}
              </div>
            </div>
            <TabContent tab={activeTab} planet={planet} posts={posts} isOwner={isOwner} onCreatePost={onCreatePost} onDeletePost={onDeletePost} updatePlanetStorage={updatePlanetStorage} activeCharacter={activeCharacter} />
          </div>
          <div className="hidden lg:block lg:col-span-4 space-y-6">
            <CommunitySidebar planet={planet} activeCharacter={activeCharacter} isOwner={isOwner} joinRequests={joinRequests} onApprove={onApproveRequest} onReject={onRejectRequest} />
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 8. КОНТРОЛЛЕР ---
export default function PlanetUI({ planetId }) {
  const router = useRouter();
  const [planet, setPlanet] = useState(null);
  const [isJoined, setIsJoined] = useState(false);
  const [activeTab, setActiveTab] = useState('posts');
  const [posts, setPosts] = useState([]);
  const [activeCharacter, setActiveCharacter] = useState(null);
  const [joinRequests, setJoinRequests] = useState([]);
  
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settingsTab, setSettingsTab] = useState('general');
  const [editName, setEditName] = useState(''); const [editDesc, setEditDesc] = useState(''); const [editTags, setEditTags] = useState([]); const [editAvatar, setEditAvatar] = useState(null); const [editBanner, setEditBanner] = useState(null); const [menuOrder, setMenuOrder] = useState(['posts', 'chats', 'gallery', 'polls']); const [modules, setModules] = useState({ posts: true, chats: true, gallery: false, polls: false });
  const avatarRef = useRef(null); const bannerRef = useRef(null);
  const ALL_TABS_CONFIG = { posts: { label: 'Лента', icon: Hash }, chats: { label: 'Чаты', icon: MessageCircle }, gallery: { label: 'Галерея', icon: ImageIcon }, polls: { label: 'Опросы', icon: BarChart2 } };

  // 1. ЗАГРУЗКА
  useEffect(() => {
    const saved = localStorage.getItem('my-amino-planets');
    if (saved) {
      const allPlanets = JSON.parse(saved);
      const found = allPlanets.find(p => p.id === planetId);
      if (found) {
        setPlanet(found);
        if (found.modules) setModules(found.modules);
        if (found.menuOrder) setMenuOrder(found.menuOrder);
        setJoinRequests(found.joinRequests || []);
        setIsJoined(found.role === 'Creator' || found.joined === true);
        
        if (found.role === 'Creator') {
           const savedProfile = localStorage.getItem('amino-user-profile');
           setActiveCharacter(savedProfile ? JSON.parse(savedProfile) : { name: 'Admin', avatar: null });
        } else if (found.activeCharacterId) {
           const allChars = JSON.parse(localStorage.getItem('amino-characters') || '[]');
           const char = allChars.find(c => c.id === found.activeCharacterId);
           setActiveCharacter(char);
        }

        if (found.posts && found.posts.length > 0) { setPosts(found.posts); } 
        else { setPosts([{ id: 'sys_welcome', authorName: 'System_Bot', authorRole: 'System', authorAvatar: 'https://api.dicebear.com/9.x/initials/svg?seed=SYS', content: `Добро пожаловать в сектор ${found.name}!\n\n${found.desc}`, timestamp: Date.now(), isSystem: true, likes: 999 }]); }
        const firstActive = (found.menuOrder || ['posts']).find(id => found.modules ? found.modules[id] : true);
        setActiveTab(firstActive || 'posts');
      }
    }
  }, [planetId]);

  useEffect(() => { if (isSettingsOpen && planet) { setEditName(planet.name); setEditDesc(planet.desc); setEditTags(planet.tags || []); setEditAvatar(planet.img); setEditBanner(planet.banner); setMenuOrder(planet.menuOrder || ['posts', 'chats', 'gallery', 'polls']); setModules(planet.modules || { posts: true, chats: true, gallery: false, polls: false }); } }, [isSettingsOpen, planet]);

  if (!planet) return <div className="min-h-screen bg-[#05070A] flex items-center justify-center text-gray-500">Загрузка...</div>;
  const isOwner = planet.role === 'Creator';

  const updatePlanetStorage = (updates) => {
    try {
      const saved = JSON.parse(localStorage.getItem('my-amino-planets') || '[]');
      const newSaved = saved.map(p => p.id === planetId ? { ...p, ...updates } : p);
      localStorage.setItem('my-amino-planets', JSON.stringify(newSaved));
      setPlanet(prev => ({...prev, ...updates}));
    } catch (e) { console.error(e); }
  };

  const handleCreatePost = (newPostData) => {
    const user = activeCharacter || { name: 'Guest', avatar: null };
    const newPost = { id: Date.now().toString(), authorId: 'me', authorName: user.name, authorAvatar: user.avatar, authorRole: isOwner ? 'Creator' : 'Member', content: newPostData.text, image: newPostData.image, timestamp: Date.now(), likes: 0 };
    const updatedPosts = [newPost, ...posts];
    setPosts(updatedPosts);
    updatePlanetStorage({ posts: updatedPosts });
  };

  const handleDeletePost = (postId) => { if(confirm("Удалить?")) { const updatedPosts = posts.filter(p => p.id !== postId); setPosts(updatedPosts); updatePlanetStorage({ posts: updatedPosts }); } };

  // --- ЛОГИКА ЗАЯВОК ---
  const handleJoin = (selectedChar) => {
    setIsJoined(true); setActiveCharacter(selectedChar); updatePlanetStorage({ joined: true, activeCharacterId: selectedChar.id });
  };

  const handleRequestJoin = () => {
    const savedProfile = localStorage.getItem('amino-user-profile');
    const user = savedProfile ? JSON.parse(savedProfile) : { name: 'Guest', avatar: null };
    const newRequest = { id: Date.now(), name: user.name, avatar: user.avatar };
    const updatedRequests = [...joinRequests, newRequest];
    setJoinRequests(updatedRequests);
    updatePlanetStorage({ joinRequests: updatedRequests });
    alert("Заявка отправлена командованию сектора.");
  };

  const handleApproveRequest = (req) => {
    if(confirm(`Принять ${req.name}?`)) {
       const updated = joinRequests.filter(r => r.id !== req.id);
       setJoinRequests(updated);
       updatePlanetStorage({ joinRequests: updated });
    }
  };

  const handleRejectRequest = (req) => {
    if(confirm(`Отклонить ${req.name}?`)) {
       const updated = joinRequests.filter(r => r.id !== req.id);
       setJoinRequests(updated);
       updatePlanetStorage({ joinRequests: updated });
    }
  };

  const handleLeave = () => { if(confirm("Покинуть сектор?")) { setIsJoined(false); updatePlanetStorage({ joined: false, activeCharacterId: null }); setIsSettingsOpen(false); setActiveCharacter(null); } };
  const handleDeletePlanet = () => { if(confirm("Уничтожить сектор?")) { const saved = JSON.parse(localStorage.getItem('my-amino-planets') || '[]'); localStorage.setItem('my-amino-planets', JSON.stringify(saved.filter(p => p.id !== planetId))); router.push('/'); } };
  const saveChanges = () => { const updatedData = { name: editName, desc: editDesc, tags: editTags, img: editAvatar, banner: editBanner, modules: modules, menuOrder: menuOrder }; setPlanet({ ...planet, ...updatedData }); updatePlanetStorage(updatedData); setIsSettingsOpen(false); };
  
  const handleFile = async (e, setFn) => { const file = e.target.files[0]; if (file) { const compressed = await compressImage(file); setFn(compressed); } };
  const addTag = (e) => { if (e.key === 'Enter' && tagInput.trim()) { e.preventDefault(); if (editTags.length < 5) { setEditTags([...editTags, tagInput.trim()]); setTagInput(''); } } };
  const moveItem = (index, direction) => { const newOrder = [...menuOrder]; if (direction === 'up' && index > 0) { [newOrder[index], newOrder[index - 1]] = [newOrder[index - 1], newOrder[index]]; } else if (direction === 'down' && index < newOrder.length - 1) { [newOrder[index], newOrder[index + 1]] = [newOrder[index + 1], newOrder[index]]; } setMenuOrder(newOrder); };
  const toggleModule = (id) => { setModules(prev => ({ ...prev, [id]: !prev[id] })); };

  if (!isJoined) return <PreviewMode planet={planet} onJoin={handleJoin} onRequest={handleRequestJoin} onSelectCharacter={handleJoin} />;

  return (
    <>
      <FullMode 
        planet={planet} isOwner={isOwner} activeTab={activeTab} setActiveTab={setActiveTab} menuOrder={menuOrder} modules={modules} ALL_TABS_CONFIG={ALL_TABS_CONFIG} setIsSettingsOpen={setIsSettingsOpen} posts={posts} onCreatePost={handleCreatePost} onDeletePost={handleDeletePost} updatePlanetStorage={updatePlanetStorage} activeCharacter={activeCharacter}
        joinRequests={joinRequests} onApproveRequest={handleApproveRequest} onRejectRequest={handleRejectRequest} 
      />
      
      {isSettingsOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsSettingsOpen(false)}></div>
          <div className="relative w-full max-w-lg bg-[#15141F] border border-white/10 rounded-[32px] shadow-2xl flex flex-col max-h-[90vh]">
            <div className="flex justify-between items-center p-6 border-b border-white/5"><h3 className="font-bold text-xl text-white">Управление Сектором</h3><button onClick={() => setIsSettingsOpen(false)}><X size={24} className="text-gray-500 hover:text-white"/></button></div>
            <div className="flex p-2 bg-[#0b0a14] mx-6 mt-6 rounded-xl border border-white/5">
               <button onClick={() => setSettingsTab('general')} className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${settingsTab === 'general' ? 'bg-[#15141F] text-white shadow' : 'text-gray-500 hover:text-white'}`}>Основное</button>
               <button onClick={() => setSettingsTab('menu')} className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${settingsTab === 'menu' ? 'bg-[#15141F] text-white shadow' : 'text-gray-500 hover:text-white'}`}>Модули</button>
            </div>
            <div className="p-6 overflow-y-auto custom-scrollbar space-y-6">
              {settingsTab === 'general' && (
                <>
                  <div className="space-y-4">
                    <div onClick={() => bannerRef.current.click()} className="h-32 rounded-xl bg-black border border-white/10 overflow-hidden relative group cursor-pointer"><img src={editBanner || planet.color} className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity"/><div className="absolute inset-0 flex items-center justify-center"><span className="flex items-center gap-2 text-xs font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity"><Upload size={14}/> Обложка</span></div><input type="file" ref={bannerRef} onChange={(e) => handleFile(e, setEditBanner)} className="hidden" accept="image/*"/></div>
                    <div className="flex items-center gap-4"><div onClick={() => avatarRef.current.click()} className="w-16 h-16 rounded-xl bg-black border border-white/10 overflow-hidden relative group cursor-pointer flex-shrink-0"><img src={editAvatar} className="w-full h-full object-cover"/><input type="file" ref={avatarRef} onChange={(e) => handleFile(e, setEditAvatar)} className="hidden" accept="image/*"/></div><div className="flex-1"><label className="text-[10px] font-bold text-gray-500 uppercase mb-1 block">Название</label><input value={editName} onChange={(e) => setEditName(e.target.value)} className="w-full bg-[#0b0a14] border border-white/10 rounded-lg px-3 py-2 text-white font-bold text-sm focus:outline-none focus:border-violet-500"/></div></div>
                  </div>
                  <div><label className="text-[10px] font-bold text-gray-500 uppercase mb-1 block">Описание</label><textarea value={editDesc} onChange={(e) => setEditDesc(e.target.value)} className="w-full bg-[#0b0a14] border border-white/10 rounded-lg px-3 py-2 text-sm text-gray-300 focus:outline-none focus:border-violet-500 min-h-[80px] resize-none"/></div>
                  <div className="pt-4 border-t border-white/5 space-y-3">{!isOwner && <button onClick={handleLeave} className="w-full py-3 rounded-xl border border-white/10 hover:bg-white/5 text-gray-400 font-bold text-sm">Покинуть</button>}{isOwner && <button onClick={handleDeletePlanet} className="w-full py-3 rounded-xl border border-red-500/20 bg-red-500/10 text-red-500 font-bold text-sm hover:bg-red-500 hover:text-white transition-all">Уничтожить</button>}</div>
                </>
              )}
              {settingsTab === 'menu' && (
                <div className="space-y-3">
                   {menuOrder.map((tabId, index) => {
                     const info = ALL_TABS_CONFIG[tabId]; const isEnabled = modules[tabId];
                     return (
                       <div key={tabId} className={`flex items-center justify-between p-3 rounded-xl border transition-all ${isEnabled ? 'bg-[#0b0a14] border-white/10' : 'opacity-50 border-transparent'}`}>
                         <div className="flex items-center gap-3"><button onClick={() => toggleModule(tabId)} className={`w-5 h-5 rounded border flex items-center justify-center ${isEnabled ? 'bg-violet-500 border-violet-500' : 'border-gray-600'}`}>{isEnabled && <Settings size={12} className="text-white"/>}</button><div className="flex items-center gap-2"><info.icon size={16} className="text-gray-400"/><span className="font-bold text-sm">{info.label}</span></div></div>
                         {isEnabled && (<div className="flex gap-1"><button onClick={() => moveItem(index, 'up')} disabled={index===0} className="p-1 hover:bg-white/10 rounded"><ArrowUp size={14}/></button><button onClick={() => moveItem(index, 'down')} disabled={index===menuOrder.length-1} className="p-1 hover:bg-white/10 rounded"><ArrowDown size={14}/></button></div>)}
                       </div>
                     )
                   })}
                </div>
              )}
            </div>
            <div className="p-6 border-t border-white/5 bg-[#0b0a14]/50"><button onClick={saveChanges} className="w-full py-3 bg-white text-black font-black rounded-xl hover:bg-violet-300 transition-all flex items-center justify-center gap-2"><Save size={18} /> СОХРАНИТЬ</button></div>
          </div>
        </div>
      )}
    </>
  );
}