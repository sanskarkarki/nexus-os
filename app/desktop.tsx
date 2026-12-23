"use client";

import { useEffect, useMemo, useState } from "react";
import { Rnd } from "react-rnd";
import {
  AppWindow, Calculator, ChevronDown, Code2, Command, FileText, Folder,
  Globe2, HardDrive, HelpCircle, Maximize2, Minus, Monitor, Search,
  Settings, Terminal, X, Wifi, Battery, Volume2, Power, Palette, Download,
  FileCode2, Home, RefreshCw
} from "lucide-react";

type AppId = "files" | "terminal" | "editor" | "settings" | "about" | "browser";
type Win = { id: number; app: AppId; title: string; minimized: boolean; maximized: boolean; z: number };

const appMeta: Record<AppId, { title: string; icon: React.ReactNode }> = {
  files: { title: "File Explorer", icon: <Folder size={17} /> },
  terminal: { title: "Terminal", icon: <Terminal size={17} /> },
  editor: { title: "Text Editor", icon: <Code2 size={17} /> },
  settings: { title: "Settings", icon: <Settings size={17} /> },
  about: { title: "About Nexus", icon: <Monitor size={17} /> },
  browser: { title: "Browser", icon: <Globe2 size={17} /> }
};

const starterText = `// Welcome to Nexus Editor
// A small workspace inside your browser.

const system = {
  name: "Nexus OS",
  version: "0.1.0",
  status: "online"
};

console.log(\`Welcome to \${system.name}\`);
`;

export default function Desktop() {
  const [windows, setWindows] = useState<Win[]>([]);
  const [counter, setCounter] = useState(0);
  const [topZ, setTopZ] = useState(10);
  const [launcher, setLauncher] = useState(false);
  const [search, setSearch] = useState("");
  const [clock, setClock] = useState("");
  const [wallpaper, setWallpaper] = useState("aurora");
  const [accent, setAccent] = useState("#8b7cff");
  const [editorText, setEditorText] = useState(starterText);
  const [terminalLines, setTerminalLines] = useState<string[]>(["Nexus Terminal [Version 0.1.0]", "Type 'help' to see available commands."]);
  const [terminalInput, setTerminalInput] = useState("");
  const [browserUrl, setBrowserUrl] = useState("https://example.com");

  useEffect(() => {
    const update = () => setClock(new Intl.DateTimeFormat([], { hour: "2-digit", minute: "2-digit" }).format(new Date()));
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  const openApp = (app: AppId) => {
    const existing = windows.find(w => w.app === app && !w.minimized);
    if (existing) {
      focusWindow(existing.id);
      return;
    }
    const minimized = windows.find(w => w.app === app && w.minimized);
    const z = topZ + 1;
    setTopZ(z);
    if (minimized) {
      setWindows(prev => prev.map(w => w.id === minimized.id ? { ...w, minimized: false, z } : w));
      return;
    }
    const id = counter + 1;
    setCounter(id);
    setWindows(prev => [...prev, { id, app, title: appMeta[app].title, minimized: false, maximized: false, z }]);
    setLauncher(false);
  };

  const focusWindow = (id: number) => {
    const z = topZ + 1;
    setTopZ(z);
    setWindows(prev => prev.map(w => w.id === id ? { ...w, z } : w));
  };
  const closeWindow = (id: number) => setWindows(prev => prev.filter(w => w.id !== id));
  const minimizeWindow = (id: number) => setWindows(prev => prev.map(w => w.id === id ? { ...w, minimized: true } : w));
  const toggleMaximize = (id: number) => setWindows(prev => prev.map(w => w.id === id ? { ...w, maximized: !w.maximized } : w));

  const runCommand = () => {
    const command = terminalInput.trim();
    if (!command) return;
    let output = "";
    const [verb, ...args] = command.split(" ");
    switch (verb.toLowerCase()) {
      case "help": output = "Available: help, date, whoami, ls, clear, echo <text>, neofetch"; break;
      case "date": output = new Date().toString(); break;
      case "whoami": output = "guest@nexus"; break;
      case "ls": output = "Desktop  Documents  Downloads  Projects  README.md"; break;
      case "echo": output = args.join(" "); break;
      case "neofetch": output = "NEXUS OS 0.1.0\\nBrowser-based desktop\\nKernel: simulated\\nShell: nexus-sh"; break;
      case "clear": setTerminalLines([]); setTerminalInput(""); return;
      default: output = `Command not found: ${verb}. Type 'help' for commands.`;
    }
    setTerminalLines(prev => [...prev, `guest@nexus:~$ ${command}`, output]);
    setTerminalInput("");
  };

  const filteredApps = useMemo(() => (Object.keys(appMeta) as AppId[]).filter(app => appMeta[app].title.toLowerCase().includes(search.toLowerCase())), [search]);

  return (
    <main className={`desktop wallpaper-${wallpaper}`} style={{ "--accent": accent } as React.CSSProperties}>
      <div className="topbar">
        <div className="top-left"><div className="nexus-mark"><Command size={14} /></div><strong>NEXUS</strong><span className="top-divider" /><button onClick={() => setLauncher(v => !v)}>Workspace <ChevronDown size={13} /></button><span className="top-muted">Desktop</span></div>
        <div className="top-right"><span><Wifi size={14} /></span><span><Volume2 size={14} /></span><span><Battery size={15} /></span><span className="clock">{clock}</span></div>
      </div>

      <section className="desktop-area" onMouseDown={() => setLauncher(false)}>
        <div className="desktop-shortcuts">
          <button className="shortcut" onClick={(e) => { e.stopPropagation(); openApp("files"); }}><span className="shortcut-icon folder-icon"><Folder size={26} /></span><span>My Files</span></button>
          <button className="shortcut" onClick={(e) => { e.stopPropagation(); openApp("editor"); }}><span className="shortcut-icon editor-icon"><FileCode2 size={25} /></span><span>Editor</span></button>
          <button className="shortcut" onClick={(e) => { e.stopPropagation(); openApp("terminal"); }}><span className="shortcut-icon terminal-icon"><Terminal size={25} /></span><span>Terminal</span></button>
          <button className="shortcut" onClick={(e) => { e.stopPropagation(); openApp("about"); }}><span className="shortcut-icon about-icon"><AppWindow size={25} /></span><span>About Nexus</span></button>
        </div>

        {windows.filter(w => !w.minimized).map(win => (
          <Rnd
            key={win.id}
            default={{ x: 210 + (win.id % 4) * 34, y: 90 + (win.id % 4) * 28, width: win.app === "files" ? 690 : 620, height: win.app === "terminal" ? 390 : 460 }}
            minWidth={360} minHeight={250}
            bounds="parent"
            dragHandleClassName="window-titlebar"
            style={{ zIndex: win.z, display: "flex" }}
            size={win.maximized ? { width: "100%", height: "100%" } : undefined}
            position={win.maximized ? { x: 0, y: 0 } : undefined}
            enableResizing={!win.maximized}
            disableDragging={win.maximized}
            onMouseDown={() => focusWindow(win.id)}
          >
            <div className={`window window-${win.app}`}>
              <div className="window-titlebar">
                <div className="window-title">{appMeta[win.app].icon}<span>{win.title}</span></div>
                <div className="window-controls">
                  <button aria-label="Minimize" onClick={() => minimizeWindow(win.id)}><Minus size={14} /></button>
                  <button aria-label="Maximize" onClick={() => toggleMaximize(win.id)}><Maximize2 size={12} /></button>
                  <button className="close-control" aria-label="Close" onClick={() => closeWindow(win.id)}><X size={14} /></button>
                </div>
              </div>
              <div className="window-content">
                {win.app === "files" && <FileExplorer />}
                {win.app === "terminal" && <div className="terminal-view"><div className="terminal-output">{terminalLines.map((line, i) => <div key={i} className={line.startsWith("guest@") ? "terminal-prompt" : ""}>{line}</div>)}</div><form className="terminal-form" onSubmit={e => { e.preventDefault(); runCommand(); }}><span>guest@nexus:~$</span><input autoFocus value={terminalInput} onChange={e => setTerminalInput(e.target.value)} spellCheck={false} /></form></div>}
                {win.app === "editor" && <div className="editor-view"><div className="editor-toolbar"><span><FileCode2 size={14} /> untitled.js</span><button onClick={() => { const blob = new Blob([editorText], { type: "text/javascript" }); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = "nexus-notes.js"; a.click(); URL.revokeObjectURL(url); }}><Download size={14} /> Download</button></div><textarea value={editorText} onChange={e => setEditorText(e.target.value)} spellCheck={false} /></div>}
                {win.app === "settings" && <SettingsPanel wallpaper={wallpaper} setWallpaper={setWallpaper} accent={accent} setAccent={setAccent} />}
                {win.app === "about" && <div className="about-view"><div className="about-logo"><Command size={34} /></div><h2>Nexus OS</h2><p className="about-version">Version 0.1.0 · Browser Edition</p><p>A desktop environment that lives in your browser. Built as an independent engineering project by Sanskar Karki.</p><div className="about-stats"><div><strong>06</strong><span>Applications</span></div><div><strong>01</strong><span>Workspace</span></div><div><strong>100%</strong><span>Browser-native UI</span></div></div><small>Not a real operating system. Terminal and filesystem are simulated.</small></div>}
                {win.app === "browser" && <div className="browser-view"><div className="browser-toolbar"><button onClick={() => setBrowserUrl("https://example.com")}><RefreshCw size={14} /></button><input value={browserUrl} onChange={e => setBrowserUrl(e.target.value)} /><button onClick={() => window.open(browserUrl.startsWith("http") ? browserUrl : `https://${browserUrl}`, "_blank", "noopener,noreferrer")}>Open ↗</button></div><div className="browser-placeholder"><Globe2 size={42} /><h3>Browse the web</h3><p>External pages open in a new browser tab.</p><button onClick={() => window.open("https://example.com", "_blank", "noopener,noreferrer")}>Open example.com</button></div></div>}
              </div>
            </div>
          </Rnd>
        ))}
      </section>

      {launcher && <div className="launcher" onMouseDown={e => e.stopPropagation()}><div className="launcher-head"><div><span className="launcher-eyebrow">NEXUS WORKSPACE</span><h2>Applications</h2></div><button onClick={() => setLauncher(false)}><X size={17} /></button></div><div className="launcher-search"><Search size={16} /><input placeholder="Search applications..." value={search} onChange={e => setSearch(e.target.value)} /></div><div className="launcher-grid">{filteredApps.map(app => <button key={app} onClick={() => openApp(app)}><span>{appMeta[app].icon}</span>{appMeta[app].title}</button>)}</div><div className="launcher-footer"><span>Signed in as <b>Guest</b></span><button onClick={() => openApp("settings")}><Settings size={15} /> Settings</button></div></div>}

      <div className="dock-wrap"><div className="dock">
        <button className="dock-launcher" title="Applications" onClick={() => setLauncher(v => !v)}><Command size={20} /></button>
        <div className="dock-separator" />
        {(["files", "terminal", "editor", "browser", "settings"] as AppId[]).map(app => <button key={app} className={`dock-app ${windows.some(w => w.app === app && !w.minimized) ? "active" : ""}`} title={appMeta[app].title} onClick={() => openApp(app)}>{appMeta[app].icon}</button>)}
        <div className="dock-separator" />
        <button className="dock-power" title="About Nexus" onClick={() => openApp("about")}><Power size={18} /></button>
      </div></div>
      <div className="build-label">NEXUS OS <span>0.1.0</span></div>
    </main>
  );
}


function FileExplorer() {
  const [folder, setFolder] = useState("Home");

  const items =
    folder === "Home"
      ? [
          { name: "Documents", type: "folder", icon: <Folder /> },
          { name: "Downloads", type: "folder", icon: <Folder /> },
          { name: "Projects", type: "folder", icon: <Folder /> },
          { name: "README.md", type: "file", icon: <FileText /> },
          { name: "welcome.js", type: "file", icon: <FileCode2 /> }
        ]
      : [
          { name: "Getting Started.txt", type: "file", icon: <FileText /> },
          { name: "Project Notes.md", type: "file", icon: <FileText /> }
        ];

  return (
    <div className="files-layout">
      <aside className="files-sidebar">
        <div className="sidebar-label">PLACES</div>

        {["Home", "Documents", "Downloads", "Projects"].map((item) => (
          <button
            className={folder === item ? "selected" : ""}
            key={item}
            onClick={() => setFolder(item)}
          >
            {item === "Home" ? (
              <Home size={15} />
            ) : (
              <Folder size={15} />
            )}
            {item}
          </button>
        ))}

        <div className="sidebar-label storage-label">STORAGE</div>

        <div className="storage-row">
          <HardDrive size={15} />
          Browser Space
        </div>

        <div className="storage-meter">
          <span />
        </div>

        <small>Local demo storage</small>
      </aside>

      <div className="files-main">
        <div className="files-path">
          <span>Home</span>
          <span>/</span>
          <b>{folder}</b>
        </div>

        <div className="file-grid">
          {items.map((item) => (
            <button
              key={item.name}
              className="file-item"
              onDoubleClick={() => {
                if (item.type === "folder") {
                  setFolder(item.name);
                }
              }}
            >
              {item.icon}
              <span>{item.name}</span>
            </button>
          ))}
        </div>

        <div className="files-status">
          {items.length} items · Double-click a folder to open
        </div>
      </div>
    </div>
  );
}


function SettingsPanel({
  wallpaper,
  setWallpaper,
  accent,
  setAccent
}: {
  wallpaper: string;
  setWallpaper: (value: string) => void;
  accent: string;
  setAccent: (value: string) => void;
}) {
  return (
    <div className="settings-view">
      <div className="settings-intro">
        <h2>Personalization</h2>
        <p>Make this workspace yours.</p>
      </div>

      <section>
        <h3>
          <Palette size={16} />
          Wallpaper
        </h3>

        <div className="wallpaper-options">
          {[
            { id: "aurora", name: "Aurora" },
            { id: "midnight", name: "Midnight" },
            { id: "dusk", name: "Dusk" }
          ].map((item) => (
            <button
              key={item.id}
              className={wallpaper === item.id ? "chosen" : ""}
              onClick={() => setWallpaper(item.id)}
            >
              <span className={`wallpaper-thumb wallpaper-${item.id}`} />
              {item.name}
            </button>
          ))}
        </div>
      </section>

      <section>
        <h3>
          <Palette size={16} />
          Accent color
        </h3>

        <div className="accent-options">
          {[
            "#8b7cff",
            "#4bc6a8",
            "#e7a85b",
            "#e879a5",
            "#63a8ff"
          ].map((color) => (
            <button
              key={color}
              aria-label={`Set accent ${color}`}
              className={accent === color ? "chosen" : ""}
              style={{ background: color }}
              onClick={() => setAccent(color)}
            />
          ))}
        </div>
      </section>

      <div className="settings-note">
        Changes apply immediately to this session.
      </div>
    </div>
  );
}

