import { useMemo, useState } from "react";
import {
  Activity, Bell, ChevronDown, CircleHelp, Compass, Download, Hash,
  MessageCircle, Palette, Plus, Search, Settings, ShieldCheck, SlidersHorizontal,
  Smile, Sparkles, Store, ToggleLeft, Type, Users, WandSparkles, X
} from "lucide-react";

type Tab = "chat" | "plugins" | "themes" | "store" | "settings";

const starterPlugins = [
  { name: "Quick Reactions", description: "Быстрые реакции рядом с сообщениями.", enabled: true, version: "1.0.0" },
  { name: "Compact Messages", description: "Более компактное отображение чата.", enabled: false, version: "1.0.0" },
  { name: "Readable Timestamps", description: "Удобный формат времени сообщений.", enabled: true, version: "1.0.0" }
];

const starterThemes = [
  { name: "Midnight", description: "Тёмная тема FastCord по умолчанию.", color: "#7c6cf2" },
  { name: "Ocean", description: "Холодные синие акценты.", color: "#3997d8" },
  { name: "Rose", description: "Мягкие розово-фиолетовые акценты.", color: "#d76ca8" }
];

function App() {
  const [tab, setTab] = useState<Tab>("chat");
  const [activeChannel, setActiveChannel] = useState("general");
  const [plugins, setPlugins] = useState(starterPlugins);
  const [theme, setTheme] = useState(starterThemes[0]);
  const [css, setCss] = useState(":root {\\n  --accent: #7c6cf2;\\n  --panel: #171a21;\\n}");
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState("FastCord запущен в режиме предварительного просмотра.");

  const filteredPlugins = useMemo(
    () => plugins.filter(p => p.name.toLowerCase().includes(search.toLowerCase())),
    [plugins, search]
  );

  const togglePlugin = (name: string) => {
    setPlugins(current => current.map(p => p.name === name ? { ...p, enabled: !p.enabled } : p));
  };

  const applyTheme = (selected: typeof theme) => {
    setTheme(selected);
    document.documentElement.style.setProperty("--accent", selected.color);
    setNotice(`Тема «${selected.name}» применена.`);
  };

  const nav = (value: Tab, label: string, Icon: typeof MessageCircle) => (
    <button className={`nav-item ${tab === value ? "selected" : ""}`} onClick={() => setTab(value)}>
      <Icon size={17} /><span>{label}</span>
    </button>
  );

  return (
    <div className="app-shell">
      <aside className="server-rail">
        <div className="brand-mark">F</div>
        <div className="rail-divider" />
        <button className="server active" title="FastCord">FC</button>
        <button className="server" title="Добавить сервер"><Plus size={20}/></button>
        <button className="server" title="Обзор"><Compass size={19}/></button>
        <div className="rail-bottom"><button className="server"><Download size={18}/></button></div>
      </aside>

      <aside className="sidebar">
        <div className="workspace">
          <div><strong>FastCord</strong><small>Desktop client</small></div>
          <ChevronDown size={17}/>
        </div>
        <div className="sidebar-scroll">
          <div className="section-label">РАБОЧЕЕ ПРОСТРАНСТВО</div>
          {nav("chat", "Сообщения", MessageCircle)}
          {nav("plugins", "Плагины", WandSparkles)}
          {nav("themes", "Темы и CSS", Palette)}
          {nav("store", "Магазин", Store)}
          {nav("settings", "Настройки", Settings)}
          <div className="section-label channels-label">ТЕКСТОВЫЕ КАНАЛЫ <Plus size={14}/></div>
          {["general", "announcements", "development"].map(channel => (
            <button key={channel} className={`channel ${activeChannel === channel && tab === "chat" ? "channel-active" : ""}`}
              onClick={() => { setActiveChannel(channel); setTab("chat"); }}>
              <Hash size={16}/>{channel}
            </button>
          ))}
          <div className="sidebar-tip">
            <Sparkles size={16}/>
            <div><b>Настрой FastCord</b><p>Выбирай темы и управляй расширениями.</p></div>
          </div>
        </div>
        <div className="user-panel">
          <div className="avatar">U</div>
          <div className="user-meta"><b>Local User</b><small>Предпросмотр</small></div>
          <button className="icon-button" onClick={() => setTab("settings")}><Settings size={17}/></button>
        </div>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <div className="breadcrumbs"><span>{tab === "chat" ? "ТЕКСТОВЫЕ КАНАЛЫ" : "FASTCORD"}</span><b>{tab === "chat" ? `# ${activeChannel}` : tabTitle(tab)}</b></div>
          <div className="top-actions">
            <div className="search-box"><Search size={15}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Поиск"/></div>
            <button className="icon-button" title="Уведомления"><Bell size={18}/></button>
            <button className="icon-button" title="Помощь"><CircleHelp size={18}/></button>
          </div>
        </header>

        <section className="content">
          {tab === "chat" && <div className="welcome-view">
            <div className="welcome-icon"><MessageCircle size={28}/></div>
            <div className="eyebrow">FASTCORD / PREVIEW</div>
            <h1>Добро пожаловать в FastCord</h1>
            <p className="lead">Твой настраиваемый desktop-клиент. Здесь появится подключение к поддерживаемым Discord API-функциям.</p>
            <div className="preview-card">
              <div className="preview-card-head"><div className="online-dot"/><b>Канал #{activeChannel}</b><span>Предпросмотр интерфейса</span></div>
              <div className="message-row"><div className="message-avatar purple">F</div><div><b>FastCord</b><small>Сейчас</small><p>Интерфейс готов к дальнейшей разработке. Следующий этап — архитектура расширений и подключение API.</p></div></div>
              <div className="message-row"><div className="message-avatar blue">D</div><div><b>Developer</b><small>Сейчас</small><p>Темы, плагины и редактор CSS будут доступны в боковом меню.</p></div></div>
            </div>
            <div className="notice"><ShieldCheck size={16}/>{notice}</div>
          </div>}

          {tab === "plugins" && <div className="page">
            <div className="page-heading"><div><div className="eyebrow">EXTENSIONS</div><h1>Менеджер плагинов</h1><p>Управляй установленными расширениями FastCord.</p></div><button className="primary-button" onClick={() => setTab("store")}><Plus size={16}/> Найти плагины</button></div>
            <div className="info-banner"><ShieldCheck size={18}/><span>Пока доступны демонстрационные расширения. Загрузка и выполнение стороннего кода будут добавлены после реализации безопасной системы разрешений.</span></div>
            <div className="plugin-list">{filteredPlugins.map(plugin => <div className="plugin-card" key={plugin.name}><div className="plugin-icon"><WandSparkles size={19}/></div><div className="plugin-info"><b>{plugin.name}</b><p>{plugin.description}</p><small>Версия {plugin.version}</small></div><button className={`switch ${plugin.enabled ? "on" : ""}`} onClick={() => togglePlugin(plugin.name)} aria-label={`Переключить ${plugin.name}`}><span/></button></div>)}</div>
          </div>}

          {tab === "themes" && <div className="page">
            <div className="page-heading"><div><div className="eyebrow">APPEARANCE</div><h1>Темы и CSS</h1><p>Настрой акцентный цвет и собственные стили.</p></div><button className="primary-button" onClick={() => setNotice("Настройки оформления сохранены локально.")}>Сохранить</button></div>
            <h3 className="subheading">Готовые темы</h3><div className="theme-grid">{starterThemes.map(item => <button className={`theme-card ${theme.name === item.name ? "theme-selected" : ""}`} key={item.name} onClick={() => applyTheme(item)}><div className="theme-preview" style={{background: `linear-gradient(135deg, #202431 0 58%, ${item.color} 58% 100%)`}}><span style={{background:item.color}}/></div><b>{item.name}</b><small>{item.description}</small></button>)}</div>
            <div className="editor-heading"><div><h3 className="subheading">CSS Editor</h3><p>Пользовательские стили интерфейса.</p></div><button className="secondary-button" onClick={() => { document.documentElement.style.setProperty("--accent", theme.color); setNotice("Акцентная тема восстановлена."); }}>Сбросить предпросмотр</button></div>
            <textarea className="code-editor" spellCheck={false} value={css} onChange={e => setCss(e.target.value)} />
            <button className="primary-button apply-css" onClick={() => { const match = css.match(/--accent\\s*:\\s*(#[0-9a-fA-F]{3,8})/); if (match) document.documentElement.style.setProperty("--accent", match[1]); setNotice("CSS применён к текущему предпросмотру."); }}>Применить CSS</button>
          </div>}

          {tab === "store" && <div className="page">
            <div className="page-heading"><div><div className="eyebrow">DISCOVER</div><h1>Магазин модификаций</h1><p>Каталог тем и расширений FastCord.</p></div><span className="coming-pill">SOON</span></div>
            <div className="store-empty"><div className="store-art"><Store size={30}/></div><h2>Магазин готовится к запуску</h2><p>Здесь появятся каталог расширений, страницы авторов, версии, отзывы и установка в один клик.</p><button className="secondary-button" onClick={() => setTab("plugins")}>Открыть менеджер плагинов</button></div>
          </div>}

          {tab === "settings" && <div className="page">
            <div className="page-heading"><div><div className="eyebrow">PREFERENCES</div><h1>Настройки</h1><p>Параметры внешнего вида и приложения.</p></div></div>
            <div className="settings-group"><h3>Внешний вид</h3><div className="setting-row"><div className="setting-icon"><Palette size={18}/></div><div><b>Акцентный цвет</b><p>Текущая тема: {theme.name}</p></div><span className="color-dot" style={{background:theme.color}}/></div><div className="setting-row"><div className="setting-icon"><Type size={18}/></div><div><b>Пользовательские шрифты</b><p>Поддержка локальных шрифтов будет добавлена в следующем этапе.</p></div><span className="coming-pill">SOON</span></div><div className="setting-row"><div className="setting-icon"><SlidersHorizontal size={18}/></div><div><b>Плотность интерфейса</b><p>Стандартная</p></div><span className="coming-pill">SOON</span></div></div>
            <div className="settings-group"><h3>О приложении</h3><div className="setting-row"><div className="setting-icon"><Activity size={18}/></div><div><b>FastCord Desktop</b><p>Версия 0.1.0 · ранняя сборка</p></div></div></div>
          </div>}
        </section>
        <footer className="statusbar"><span><span className="online-dot"/> FastCord локально</span><span>v0.1.0 · Preview</span></footer>
      </main>
    </div>
  );
}

function tabTitle(tab: Tab) {
  return ({ chat: "Сообщения", plugins: "Плагины", themes: "Темы и CSS", store: "Магазин", settings: "Настройки" })[tab];
}

export default App;
