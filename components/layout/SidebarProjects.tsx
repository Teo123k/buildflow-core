"use client";

import MiniAgentChatDock from "./MiniAgentChatDock";

export default function SidebarProjects({
  onOpenChat,
  currentAgent,
}: {
  onOpenChat: () => void;
  currentAgent: string;
}) {
  return (
    <div className="w-60 border-r bg-white flex flex-col">
      <div className="p-4 font-semibold">Projects</div>

      {/* TEMP PROJECT LIST */}
      <div className="px-4 text-sm text-gray-600">Project 1</div>
      <div className="px-4 text-sm text-gray-600">Project 2</div>

      {/* Chat Dock at bottom */}
      <div className="mt-auto p-4">
        <MiniAgentChatDock currentAgent={currentAgent} onOpenChat={onOpenChat} />
      </div>
    </div>
  );
}

