import React, { useState } from 'react';
import { Copy, UserPlus, MessageSquare } from 'lucide-react';

export function Sidebar({ myPeerId, onConnect, recentChats, onSelectChat, activeChat }) {
    const [friendId, setFriendId] = useState('');

    const copyToClipboard = () => {
        navigator.clipboard.writeText(myPeerId);
        alert('ID copied!');
    };

    const handleConnect = (e) => {
        e.preventDefault();
        if (friendId) {
            onConnect(friendId);
            setFriendId('');
        }
    };

    return (
        <aside className="w-full md:w-1/3 lg:w-1/4 bg-whatsapp-bg border-r border-whatsapp-incoming flex flex-col h-full">
            {/* Header / Profile */}
            <div className="p-4 bg-whatsapp-incoming flex items-center justify-between shadow-md">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center text-white font-bold">
                        ME
                    </div>
                    <div className="text-sm text-gray-300">
                        <p className="text-xs text-gray-500">My ID:</p>
                        <div className="flex items-center gap-2 cursor-pointer hover:text-white" onClick={copyToClipboard}>
                            <span className="font-mono truncate w-24">{myPeerId || 'Connecting...'}</span>
                            <Copy size={14} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Connect Section */}
            <div className="p-4 border-b border-whatsapp-incoming">
                <form onSubmit={handleConnect} className="flex gap-2">
                    <input
                        type="text"
                        placeholder="Enter Friend's ID"
                        className="flex-1 bg-whatsapp-chat rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-whatsapp-green"
                        value={friendId}
                        onChange={(e) => setFriendId(e.target.value)}
                    />
                    <button type="submit" className="bg-whatsapp-green p-2 rounded-lg text-white hover:bg-whatsapp-dark transition">
                        <UserPlus size={20} />
                    </button>
                </form>
            </div>

            {/* Recent Chats */}
            <div className="flex-1 overflow-y-auto">
                {recentChats.length === 0 ? (
                    <div className="p-8 text-center text-gray-500 text-sm">
                        No chats yet. Share your ID to start!
                    </div>
                ) : (
                    recentChats.map((chatId) => (
                        <div
                            key={chatId}
                            onClick={() => onSelectChat(chatId)}
                            className={`p-3 flex items-center gap-3 cursor-pointer hover:bg-whatsapp-incoming transition ${activeChat === chatId ? 'bg-whatsapp-incoming' : ''
                                }`}
                        >
                            <div className="w-12 h-12 rounded-full bg-whatsapp-teal flex items-center justify-center text-white">
                                <MessageSquare size={20} />
                            </div>
                            <div className="flex-1 overflow-hidden">
                                <h3 className="text-white font-medium truncate">{chatId}</h3>
                                <p className="text-xs text-gray-400 truncate">Click to chat</p>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </aside>
    );
}
