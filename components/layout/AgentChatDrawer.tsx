"use client";

interface AgentChatDrawerProps {
  isOpen: boolean;
  currentAgent: string;
  onClose: () => void;
}

export default function AgentChatDrawer({
  isOpen,
  currentAgent,
  onClose,
}: AgentChatDrawerProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/30 flex justify-start items-end z-50">
      <div className="w-80 h-96 bg-white rounded-tr-xl shadow-xl p-4 flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center mb-3">
          <div className="font-semibold">💬 Chat with {currentAgent}</div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-lg"
          >
            ✕
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto bg-gray-50 rounded-md p-3 text-sm text-gray-700">
          <div className="text-gray-500 text-xs text-center">No messages yet</div>
        </div>

        {/* Input */}
        <div className="mt-3 flex gap-2">
          <input
            className="flex-1 border rounded-lg px-3 py-2 text-sm"
            placeholder="Type a message..."
          />
          <button className="px-3 py-2 bg-indigo-500 text-white rounded-lg text-sm">
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

