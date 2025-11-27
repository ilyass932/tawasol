import React, { useState, useRef, useEffect } from 'react';
import { Send, Phone, Video, MoreVertical } from 'lucide-react';

export function ChatWindow({ activeChat, messages, onSendMessage }) {
    const [input, setInput] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (input.trim()) {
            onSendMessage(input);
            setInput('');
        }
    };

    if (!activeChat) {
        return (
            <div className="flex-1 bg-whatsapp-chat flex items-center justify-center flex-col gap-4 text-center p-8 border-b-8 border-whatsapp-green">
                <h1 className="text-3xl font-light text-gray-300">WhatsApp Web Clone</h1>
                <p className="text-sm text-gray-500">
                    Send and receive messages without keeping your phone online.<br />
                    Use WhatsApp on up to 4 linked devices and 1 phone.
                </p>
            </div>
        );
    }

    return (
        <main className="flex-1 flex flex-col bg-whatsapp-chat h-full relative">
            {/* Header */}
            <header className="bg-whatsapp-incoming p-3 flex items-center justify-between shadow-sm z-10">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-whatsapp-teal flex items-center justify-center text-white">
                        {activeChat.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                        <h2 className="text-white font-medium truncate w-48 md:w-auto">{activeChat}</h2>
                        <p className="text-xs text-gray-400">Online</p>
                    </div>
                </div>
                <div className="flex items-center gap-4 text-gray-400">
                    <button className="hover:text-white"><Video size={20} /></button>
                    <button className="hover:text-white"><Phone size={20} /></button>
                    <button className="hover:text-white"><MoreVertical size={20} /></button>
                </div>
            </header>

            {/* Messages Area */}
            <div
                className="flex-1 overflow-y-auto p-4 md:p-8 flex flex-col gap-2"
                style={{ backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")', opacity: 0.95 }}
            >
                {messages.map((msg, idx) => (
                    <div
                        key={idx}
                        className={`max-w-[80%] md:max-w-[60%] p-2 rounded-lg text-sm shadow-sm relative ${msg.sender === 'me'
                                ? 'self-end bg-whatsapp-outgoing text-white rounded-tr-none'
                                : 'self-start bg-whatsapp-incoming text-white rounded-tl-none'
                            }`}
                    >
                        <p>{msg.text}</p>
                        <span className="text-[10px] text-gray-400 block text-right mt-1">
                            {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <footer className="bg-whatsapp-incoming p-3 z-10">
                <form onSubmit={handleSend} className="flex items-center gap-2">
                    <input
                        type="text"
                        placeholder="Type a message"
                        className="flex-1 bg-whatsapp-chat rounded-lg px-4 py-3 text-white focus:outline-none"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />
                    <button
                        type="submit"
                        className={`p-3 rounded-full transition ${input.trim() ? 'text-whatsapp-green' : 'text-gray-500'}`}
                        disabled={!input.trim()}
                    >
                        <Send size={20} />
                    </button>
                </form>
            </footer>
        </main>
    );
}
