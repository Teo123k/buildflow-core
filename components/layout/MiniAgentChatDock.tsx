"use client";

interface MiniAgentChatDockProps {
  currentAgent: string;
  onOpenChat: () => void;
}

export default function MiniAgentChatDock({
  currentAgent,
  onOpenChat,
}: MiniAgentChatDockProps) {
  return (
    <button
      onClick={onOpenChat}
      className="w-full h-12 bg-gray-200 rounded-lg flex items-center justify-center text-sm hover:bg-gray-300 transition"
    >
      💬 Chat with {currentAgent}
    </button>
  );
}

