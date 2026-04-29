import { BookOpen, GraduationCap, Menu, MessageSquare, X } from "lucide-react";
import { useState } from "react";
import ChatInterface from "./components/ChatInterface";
import ToolLibrary from "./components/ToolLibrary";

type ActiveTab = "chat" | "tools";

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("chat");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Header */}
      <header
        className="shrink-0 flex items-center justify-between px-4 py-3 shadow-md"
        style={{ backgroundColor: "#006C45" }}
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-white font-bold text-base leading-tight block">
              Radboud University
            </span>
            <span className="text-white/80 text-xs leading-tight block">
              Teaching Assistant
            </span>
          </div>
        </div>

        {/* Desktop tabs */}
        <nav className="hidden md:flex gap-1" aria-label="Main navigation">
          <button
            type="button"
            data-ocid="nav.chat_tab"
            onClick={() => setActiveTab("chat")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-smooth ${
              activeTab === "chat"
                ? "bg-white/20 text-white"
                : "text-white/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            Chat
          </button>
          <button
            type="button"
            data-ocid="nav.tools_tab"
            onClick={() => setActiveTab("tools")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-smooth ${
              activeTab === "tools"
                ? "bg-white/20 text-white"
                : "text-white/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Tool Library
          </button>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          data-ocid="nav.mobile_menu"
          className="md:hidden text-white p-1.5 rounded-lg hover:bg-white/10 transition-smooth"
          onClick={() => setSidebarOpen((prev) => !prev)}
          aria-label={sidebarOpen ? "Close menu" : "Open menu"}
        >
          {sidebarOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </header>

      {/* Mobile nav dropdown */}
      {sidebarOpen && (
        <div className="md:hidden border-b border-border bg-card shadow-sm shrink-0">
          <div className="flex gap-1 p-2">
            <button
              type="button"
              data-ocid="nav.mobile_chat_tab"
              onClick={() => {
                setActiveTab("chat");
                setSidebarOpen(false);
              }}
              className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-smooth ${
                activeTab === "chat"
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-muted"
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              Chat
            </button>
            <button
              type="button"
              data-ocid="nav.mobile_tools_tab"
              onClick={() => {
                setActiveTab("tools");
                setSidebarOpen(false);
              }}
              className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-smooth ${
                activeTab === "tools"
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-muted"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Tool Library
            </button>
          </div>
        </div>
      )}

      {/* Main content — desktop: split view, mobile: tabs */}
      <main className="flex-1 overflow-hidden flex">
        {/* Chat panel */}
        <div
          data-ocid="chat.panel"
          className={`${activeTab === "chat" ? "flex" : "hidden"} md:flex flex-col flex-1 overflow-hidden min-w-0`}
        >
          <ChatInterface />
        </div>

        {/* Divider (desktop only) */}
        <div className="hidden md:block w-px bg-border shrink-0" />

        {/* Tool Library panel */}
        <div
          data-ocid="tools.panel"
          className={`${activeTab === "tools" ? "flex" : "hidden"} md:flex flex-col overflow-hidden`}
          style={{ width: activeTab === "tools" ? "100%" : undefined }}
        >
          <div
            className="hidden md:flex flex-col overflow-hidden h-full"
            style={{ width: 360 }}
          >
            <ToolLibrary />
          </div>
          <div className="md:hidden flex-1 overflow-hidden flex flex-col">
            <ToolLibrary />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="shrink-0 border-t border-border bg-muted/40 px-4 py-2 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()}.{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
            typeof window !== "undefined" ? window.location.hostname : "",
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-foreground transition-colors"
        >
          Built with love using caffeine.ai
        </a>
      </footer>
    </div>
  );
}
