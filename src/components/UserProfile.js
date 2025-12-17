"use client";
import React, { useState, useEffect, useRef } from 'react';
import { X, Edit3, Save, Upload, Image as ImageIcon, Type, Bold, Italic, Underline, Strikethrough, AlignCenter, Link as LinkIcon, Shield, User, Plus, Palette, Trash2, CheckCircle2 } from 'lucide-react';

// --- RICH TEXT EDITOR (Тот же, что и был) ---
const RichEditor = ({ content, onChange }) => {
  const editorRef = useRef(null);
  const execCmd = (command, value = null) => { document.execCommand(command, false, value); editorRef.current.focus(); };
  const addLink = () => { const url = prompt("Ссылка:", "https://"); if (url) execCmd('createLink', url); };
  const addImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => { document.execCommand('insertHTML', false, `<img src="${reader.result}" class="max-w-full rounded-xl border border-white/20 my-2 shadow-lg" />`); };
      reader.readAsDataURL(file);
    }
  };
  return (
    <div className="border border-white/10 rounded-xl overflow-hidden bg-[#0b0a14]">
      <div className="flex flex-wrap items-center gap-1 p-2 bg-[#15141F] border-b border-white/10">
        <button onClick={() => execCmd('bold')} className="p-1 hover:bg-white/10 rounded text-gray-400"><Bold size={14}/></button>
        <button onClick={() => execCmd('italic')} className="p-1 hover:bg-white/10 rounded text-gray-400"><Italic size={14}/></button>
        <button onClick={() => execCmd('underline')} className="p-1 hover:bg-white/10 rounded text-gray-400"><Underline size={14}/></button>
        <button onClick={() => execCmd('strikeThrough')} className="p-1 hover:bg-white/10 rounded text-gray-400"><Strikethrough size={14}/></button>
        <div className="w-px h-4 bg-white/10 mx-1"></div>
        <button onClick={() => execCmd('justifyCenter')} className="p-1 hover:bg-white/10 rounded text-gray-400"><AlignCenter size={14}/></button>
        <button onClick={addLink} className="p-1 hover:bg-white/10 rounded text-gray-400"><LinkIcon size={14}/></button>
        <label className="p-1 hover:bg-white/10 rounded text-gray-400 cursor-pointer"><ImageIcon size={14}/><input type="file" className="hidden" accept="image/*" onChange={addImage} /></label>
      </div>
      <div ref={editorRef} className="p-4 min-h-[120px] text-sm text-gray-200 outline-none max-h-[200px] overflow-y-auto" contentEditable onInput={(e) => onChange(e.currentTarget.innerHTML)} suppressContentEditableWarning={true} dangerouslySetInnerHTML={{ __html: content }}></div>
    </div>
  );
};

// --- ГЛАВНЫЙ КОМПОНЕНТ ---
export default function UserProfileModal({ isOpen, onClose, onUpdate }) {
  // Список всех персонажей
  const [characters, setCharacters] = useState([]);
  // ID выбранного персонажа в списке
  const [selectedCharId, setSelectedCharId] = useState(null);
  // Режим редактирования
  const [isEditing, setIsEditing] = useState(false);

  // Временные данные для формы редактирования
  const [formData, setFormData] = useState({});
  
  const avatarRef = useRef(null);
  const bgRef = useRef(null);

  // Инициализация
  useEffect(() => {
    const saved = localStorage.getItem('amino-characters');
    if (saved) {
      const parsed = JSON.parse(saved);
      setCharacters(parsed);
      setSelectedCharId(parsed[0]?.id); // Выбираем первого (основного)
    } else {
      // Создаем дефолтного персонажа, если пусто
      const defaultChar = {
        id: 'main',
        name: 'Guest Unit',
        tag: 'Pilot Class',
        avatar: null,
        bio: 'Система ожидает ввода данных...',
        bgType: 'color', // 'color' или 'image'
        bgValue: 'from-violet-900 to-indigo-900', // Градиент или ссылка на картинку
        isMain: true
      };
      setCharacters([defaultChar]);
      setSelectedCharId('main');
      localStorage.setItem('amino-characters', JSON.stringify([defaultChar]));
    }
  }, [isOpen]);

  // Смена персонажа в списке
  const handleSelectChar = (id) => {
    setSelectedCharId(id);
    setIsEditing(false);
  };

  // Получаем объект текущего персонажа
  const activeChar = characters.find(c => c.id === selectedCharId) || characters[0];

  // Начало редактирования
  const startEditing = () => {
    setFormData({ ...activeChar });
    setIsEditing(true);
  };

  // Обработка файлов (аватар или фон)
  const handleFile = (e, field) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, [field]: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Сохранение изменений
  const saveCharacter = () => {
    const updatedList = characters.map(c => c.id === selectedCharId ? formData : c);
    setCharacters(updatedList);
    localStorage.setItem('amino-characters', JSON.stringify(updatedList));
    
    // Если обновили основного персонажа, обновляем шапку сайта
    if (activeChar.isMain && onUpdate) {
      onUpdate({ name: formData.name, tag: formData.tag, avatar: formData.avatar });
    }
    
    setIsEditing(false);
  };

  // Создание нового персонажа
  const createNewCharacter = () => {
    const newChar = {
      id: Date.now().toString(),
      name: 'Новый Персонаж',
      tag: 'Roleplay',
      avatar: null,
      bio: 'История персонажа...',
      bgType: 'color',
      bgValue: 'from-gray-800 to-black',
      isMain: false
    };
    const updatedList = [...characters, newChar];
    setCharacters(updatedList);
    localStorage.setItem('amino-characters', JSON.stringify(updatedList));
    setSelectedCharId(newChar.id);
    setIsEditing(true); // Сразу открываем редактор
    setFormData(newChar);
  };

  // Удаление персонажа
  const deleteCharacter = (e, id) => {
    e.stopPropagation();
    if (confirm("Удалить этого персонажа?")) {
      const updatedList = characters.filter(c => c.id !== id);
      setCharacters(updatedList);
      localStorage.setItem('amino-characters', JSON.stringify(updatedList));
      if (selectedCharId === id) setSelectedCharId(updatedList[0].id);
    }
  };

  // Сделать основным (для шапки сайта)
  const setAsMain = () => {
    const updatedList = characters.map(c => ({
      ...c,
      isMain: c.id === selectedCharId
    }));
    setCharacters(updatedList);
    localStorage.setItem('amino-characters', JSON.stringify(updatedList));
    if (onUpdate) onUpdate({ name: activeChar.name, tag: activeChar.tag, avatar: activeChar.avatar });
  };

  if (!isOpen || !activeChar) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#0b0a14]/95 backdrop-blur-md" onClick={onClose}></div>
      
      <div className="relative w-full max-w-4xl h-[80vh] bg-[#15141F] border border-white/10 rounded-[32px] overflow-hidden shadow-2xl flex animate-fade-in-up">
        
        {/* --- ЛЕВАЯ КОЛОНКА: СПИСОК ПЕРСОНАЖЕЙ --- */}
        <div className="w-1/3 border-r border-white/5 bg-[#0b0a14]/50 flex flex-col">
          <div className="p-6 border-b border-white/5 flex justify-between items-center">
            <h3 className="font-bold text-gray-400 text-xs uppercase tracking-widest">Мои Роли</h3>
            <button onClick={createNewCharacter} className="p-2 bg-violet-600/20 text-violet-400 hover:bg-violet-600 hover:text-white rounded-lg transition-colors">
              <Plus size={16}/>
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-2">
            {characters.map(char => (
              <div 
                key={char.id}
                onClick={() => handleSelectChar(char.id)}
                className={`group flex items-center gap-3 p-3 rounded-xl cursor-pointer border transition-all ${selectedCharId === char.id ? 'bg-[#15141F] border-violet-500/50' : 'border-transparent hover:bg-white/5'}`}
              >
                <div className="w-10 h-10 rounded-lg overflow-hidden bg-black flex-shrink-0">
                  {char.avatar ? <img src={char.avatar} className="w-full h-full object-cover"/> : <div className="w-full h-full flex items-center justify-center text-gray-500"><User size={16}/></div>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-sm text-white truncate flex items-center gap-2">
                    {char.name}
                    {char.isMain && <span className="w-2 h-2 rounded-full bg-green-500"></span>}
                  </div>
                  <div className="text-xs text-gray-500 truncate">{char.tag}</div>
                </div>
                {/* Кнопка удаления (только если не основной и не единственный) */}
                {!char.isMain && characters.length > 1 && (
                  <button onClick={(e) => deleteCharacter(e, char.id)} className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-500/20 text-red-500 rounded transition-all">
                    <Trash2 size={14}/>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* --- ПРАВАЯ КОЛОНКА: КАРТОЧКА ПЕРСОНАЖА --- */}
        <div className="flex-1 flex flex-col relative overflow-hidden">
          
          {/* ФОН КАРТОЧКИ (Background) */}
          <div className="absolute inset-0 z-0">
            {/* Отрисовка фона: Картинка или Цвет */}
            {(isEditing ? formData.bgType : activeChar.bgType) === 'image' ? (
               <img 
                 src={isEditing ? formData.bgValue : activeChar.bgValue} 
                 className="w-full h-full object-cover opacity-40 mask-gradient-bottom" // mask-gradient создает затемнение к низу
               />
            ) : (
               <div className={`w-full h-full bg-gradient-to-b opacity-40 ${isEditing ? formData.bgValue : activeChar.bgValue}`}></div>
            )}
            {/* Градиент поверх фона для читаемости */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#15141F] via-[#15141F]/80 to-transparent"></div>
          </div>

          {/* Кнопка закрытия */}
          <button onClick={onClose} className="absolute top-6 right-6 z-50 p-2 bg-black/20 hover:bg-white/10 rounded-full text-white backdrop-blur"><X size={20}/></button>

          {/* КОНТЕНТ КАРТОЧКИ */}
          <div className="relative z-10 flex-1 flex flex-col p-8 overflow-y-auto custom-scrollbar">
            
            {/* Верхний блок: Аватар и Инфо */}
            <div className="flex items-end gap-6 mb-8 mt-10">
              <div className="relative group">
                <div className="w-32 h-32 rounded-2xl border-4 border-[#15141F] bg-[#15141F] overflow-hidden shadow-2xl">
                  {isEditing ? (
                    <div onClick={() => avatarRef.current.click()} className="w-full h-full cursor-pointer relative flex items-center justify-center bg-black/50 hover:bg-black/30">
                       {formData.avatar ? <img src={formData.avatar} className="w-full h-full object-cover opacity-50"/> : <Upload className="text-white"/>}
                       <input type="file" ref={avatarRef} onChange={(e) => handleFile(e, 'avatar')} className="hidden" accept="image/*"/>
                    </div>
                  ) : (
                    <img src={activeChar.avatar || `https://api.dicebear.com/9.x/avataaars/svg?seed=${activeChar.name}`} className="w-full h-full object-cover" />
                  )}
                </div>
              </div>
              
              <div className="flex-1 pb-2">
                {isEditing ? (
                  <div className="space-y-2">
                    <input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="bg-transparent border-b border-white/20 w-full text-3xl font-black text-white focus:outline-none focus:border-violet-500" placeholder="Имя персонажа"/>
                    <input value={formData.tag} onChange={e => setFormData({...formData, tag: e.target.value})} className="bg-transparent border-b border-white/20 w-full text-sm font-bold text-violet-400 focus:outline-none focus:border-violet-500" placeholder="Роль / Статус"/>
                  </div>
                ) : (
                  <>
                    <h1 className="text-4xl font-black text-white mb-2 leading-none drop-shadow-lg">{activeChar.name}</h1>
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 bg-violet-500/20 text-violet-300 rounded text-xs font-bold border border-violet-500/20">{activeChar.tag}</span>
                      {activeChar.isMain && <span className="text-xs font-bold text-green-500 flex items-center gap-1"><CheckCircle2 size={12}/> Main Account</span>}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Редактор Фона (Только в режиме редактирования) */}
            {isEditing && (
              <div className="bg-[#0b0a14] p-4 rounded-xl border border-white/10 mb-6">
                <label className="text-[10px] font-bold text-gray-500 uppercase mb-3 block">Фон Карточки</label>
                <div className="flex gap-4 mb-3">
                  <button onClick={() => setFormData({...formData, bgType: 'color'})} className={`flex-1 py-2 rounded text-xs font-bold flex items-center justify-center gap-2 ${formData.bgType === 'color' ? 'bg-white text-black' : 'bg-white/5 text-gray-400'}`}><Palette size={14}/> Цвет</button>
                  <button onClick={() => setFormData({...formData, bgType: 'image'})} className={`flex-1 py-2 rounded text-xs font-bold flex items-center justify-center gap-2 ${formData.bgType === 'image' ? 'bg-white text-black' : 'bg-white/5 text-gray-400'}`}><ImageIcon size={14}/> Картинка</button>
                </div>
                
                {formData.bgType === 'color' ? (
                  <div className="flex gap-2">
                    {['from-violet-900 to-indigo-900', 'from-blue-900 to-cyan-900', 'from-red-900 to-orange-900', 'from-green-900 to-emerald-900', 'from-gray-800 to-black'].map(g => (
                      <button key={g} onClick={() => setFormData({...formData, bgValue: g})} className={`w-8 h-8 rounded-full bg-gradient-to-br ${g} border-2 ${formData.bgValue === g ? 'border-white' : 'border-transparent'}`}></button>
                    ))}
                  </div>
                ) : (
                  <div onClick={() => bgRef.current.click()} className="h-20 rounded-lg border-2 border-dashed border-white/20 flex items-center justify-center cursor-pointer hover:border-violet-500 bg-black/20 overflow-hidden relative">
                    {formData.bgValue && formData.bgValue.startsWith('data:') ? <img src={formData.bgValue} className="w-full h-full object-cover absolute inset-0 opacity-50"/> : null}
                    <div className="relative z-10 flex items-center gap-2 text-xs text-gray-400"><Upload size={14}/> Загрузить фон</div>
                    <input type="file" ref={bgRef} onChange={(e) => handleFile(e, 'bgValue')} className="hidden" accept="image/*"/>
                  </div>
                )}
              </div>
            )}

            {/* Описание */}
            <div className="bg-[#0b0a14]/50 backdrop-blur rounded-2xl p-6 border border-white/5 flex-1">
               <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Shield size={12}/> Данные
               </div>
               {isEditing ? (
                 <RichEditor content={formData.bio} onChange={(val) => setFormData({...formData, bio: val})} />
               ) : (
                 <div className="prose prose-invert prose-sm max-w-none text-gray-300 leading-relaxed" dangerouslySetInnerHTML={{ __html: activeChar.bio }}></div>
               )}
            </div>

          </div>

          {/* ФУТЕР КАРТОЧКИ */}
          <div className="relative z-20 p-6 border-t border-white/5 bg-[#0b0a14]/80 backdrop-blur flex justify-between items-center">
            {!isEditing ? (
              <>
                {!activeChar.isMain ? (
                  <button onClick={setAsMain} className="px-4 py-2 rounded-xl border border-white/10 hover:bg-white/10 text-xs font-bold text-gray-400 hover:text-white transition-all">
                    Сделать основным
                  </button>
                ) : (
                  <div className="text-xs font-bold text-green-500 flex items-center gap-2"><CheckCircle2 size={14}/> Активный аккаунт</div>
                )}
                <button onClick={startEditing} className="px-6 py-2 rounded-xl bg-white text-black text-sm font-bold hover:bg-violet-200 transition-all flex items-center gap-2">
                  <Edit3 size={16}/> Изменить
                </button>
              </>
            ) : (
              <>
                <button onClick={() => setIsEditing(false)} className="px-6 py-2 rounded-xl border border-white/10 hover:bg-white/5 text-sm font-bold">Отмена</button>
                <button onClick={saveCharacter} className="px-6 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-bold flex items-center gap-2">
                  <Save size={16}/> Сохранить
                </button>
              </>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}