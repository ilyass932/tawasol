import React, { useEffect, useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatWindow } from './components/ChatWindow';
import { peerService } from './lib/peer';

function App() {
    const [myPeerId, setMyPeerId] = useState('');
    const [activeChat, setActiveChat] = useState(null);
    const [recentChats, setRecentChats] = useState([]);
    const [messages, setMessages] = useState({}); // { chatId: [msg1, msg2] }

    useEffect(() => {
        // Initialize Peer Service
        peerService.init((id) => {
            setMyPeerId(id);
        });

        // Handle incoming connections
        peerService.onConnect = (peerId) => {
            addRecentChat(peerId);
            setActiveChat(peerId);
        };

        // Handle incoming data
        peerService.onData = (data) => {
            // Assuming data is { text, sender: 'them', timestamp }
            // But we receive raw text or object. Let's standardize.
            if (data && data.type === 'message') {
                addMessage(data.senderId, { text: data.text, sender: 'them', timestamp: Date.now() });
            }
        };

        // Load chats from local storage (mock)
        const savedChats = JSON.parse(localStorage.getItem('recentChats') || '[]');
        setRecentChats(savedChats);
    }, []);

    const addRecentChat = (peerId) => {
        if (!recentChats.includes(peerId)) {
            const newChats = [peerId, ...recentChats];
            setRecentChats(newChats);
            localStorage.setItem('recentChats', JSON.stringify(newChats));
        }
    };

    const addMessage = (chatId, msg) => {
        setMessages(prev => ({
            ...prev,
            [chatId]: [...(prev[chatId] || []), msg]
        }));
    };

    const handleConnect = (peerId) => {
        peerService.connect(peerId);
        addRecentChat(peerId);
        setActiveChat(peerId);
    };

    const handleSendMessage = (text) => {
        if (!activeChat) return;

        const msg = { text, sender: 'me', timestamp: Date.now() };
        addMessage(activeChat, msg);

        // Send via PeerJS
        peerService.send({ type: 'message', text, senderId: myPeerId });
    };

    return (
        <div className="flex h-screen bg-black overflow-hidden">
            <Sidebar
                myPeerId={myPeerId}
                onConnect={handleConnect}
                recentChats={recentChats}
                onSelectChat={setActiveChat}
                activeChat={activeChat}
            />
            <ChatWindow
                activeChat={activeChat}
                messages={messages[activeChat] || []}
                onSendMessage={handleSendMessage}
            />
        </div>
    );
}

export default App;
