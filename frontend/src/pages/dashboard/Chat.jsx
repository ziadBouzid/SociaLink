import { useState, useEffect, useContext, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import DashboardLayout from "./DashboardLayout";
import { AuthContext } from "../../auth/AuthContext";
import { getMyConversations, getConversationMessages, sendMessage } from "../../api/chat.api";
import { Send, User, Search, MessageSquare, Clock, CheckCheck, Loader2, ChevronLeft, Building2 } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

export default function Chat() {
    const { user } = useContext(AuthContext);
    const [searchParams, setSearchParams] = useSearchParams();
    const selectedConvId = searchParams.get("conv");

    const [conversations, setConversations] = useState([]);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const [sending, setSending] = useState(false);
    const [loadingMessages, setLoadingMessages] = useState(false);

    const messagesEndRef = useRef(null);
    const chatListRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        fetchConversations();
        // Poll for new conversations/last messages
        const interval = setInterval(fetchConversations, 10000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (selectedConvId) {
            fetchMessages(selectedConvId);
            // Poll for new messages every 3 seconds
            const interval = setInterval(() => fetchMessages(selectedConvId, true), 3000);
            return () => clearInterval(interval);
        } else {
            setMessages([]);
        }
    }, [selectedConvId]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const fetchConversations = async () => {
        try {
            const res = await getMyConversations();
            setConversations(res.data.data);
        } catch (err) {
            console.error("Fetch convs error", err);
        } finally {
            setLoading(false);
        }
    };

    const fetchMessages = async (id, isPolling = false) => {
        if (!isPolling) setLoadingMessages(true);
        try {
            const res = await getConversationMessages(id);
            // Only update if there are new messages (simple length check for now)
            if (res.data.data.length !== messages.length) {
                setMessages(res.data.data);
            }
        } catch (err) {
            console.error("Fetch messages error", err);
        } finally {
            if (!isPolling) setLoadingMessages(false);
        }
    };

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!newMessage.trim() || sending || !selectedConvId) return;

        setSending(true);
        try {
            await sendMessage(selectedConvId, newMessage.trim());
            setNewMessage("");
            fetchMessages(selectedConvId, true);
            fetchConversations(); // Update sidebar last message
        } catch (err) {
            console.error("Send message error", err);
        } finally {
            setSending(false);
        }
    };

    const currentConv = conversations.find(c => c.conversation_id === Number(selectedConvId));

    return (
        <DashboardLayout>
            <div className="h-[calc(100vh-140px)] flex bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">

                {/* SIDEBAR: CONVERSATIONS */}
                <aside className={`w-full md:w-80 lg:w-96 border-r border-slate-50 flex flex-col ${selectedConvId ? 'hidden md:flex' : 'flex'}`}>
                    <div className="p-6 border-b border-slate-50">
                        <h2 className="text-xl font-black text-slate-900 mb-4">Messages</h2>
                        <div className="relative group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={18} />
                            <input
                                placeholder="Rechercher..."
                                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                            />
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto custom-scrollbar">
                        {loading ? (
                            <div className="p-8 text-center"><Loader2 className="animate-spin mx-auto text-blue-600" /></div>
                        ) : conversations.length === 0 ? (
                            <div className="p-8 text-center space-y-3">
                                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto text-slate-300">
                                    <MessageSquare size={32} />
                                </div>
                                <p className="text-sm font-bold text-slate-400">Aucune conversation</p>
                            </div>
                        ) : (
                            conversations.map(conv => (
                                <div
                                    key={conv.conversation_id}
                                    onClick={() => setSearchParams({ conv: conv.conversation_id })}
                                    className={`p-4 flex items-center gap-4 cursor-pointer transition-all border-l-4 ${selectedConvId === String(conv.conversation_id)
                                            ? 'bg-blue-50/50 border-blue-600'
                                            : 'border-transparent hover:bg-slate-50'
                                        }`}
                                >
                                    <div className="relative">
                                        <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center font-bold text-blue-600 overflow-hidden">
                                            {conv.otherUser.avatar ? (
                                                <img src={conv.otherUser.avatar} alt="" className="w-full h-full object-cover" />
                                            ) : (
                                                <>{conv.otherUser.name.charAt(0)}</>
                                            )}
                                        </div>
                                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-baseline mb-0.5">
                                            <h4 className="font-bold text-slate-900 truncate text-sm">{conv.otherUser.name}</h4>
                                            <span className="text-[10px] text-slate-400 font-bold whitespace-nowrap">
                                                {conv.lastMessage ? format(new Date(conv.lastMessage.created_at), 'HH:mm', { locale: fr }) : ''}
                                            </span>
                                        </div>
                                        <p className="text-xs text-slate-500 truncate font-medium">
                                            {conv.lastMessage ? conv.lastMessage.content : "Nouvelle conversation"}
                                        </p>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </aside>

                {/* MAIN AREA: MESSAGES */}
                <main className={`flex-1 flex flex-col min-w-0 bg-slate-50/30 ${!selectedConvId ? 'hidden md:flex' : 'flex'}`}>
                    {selectedConvId ? (
                        <>
                            {/* Chat Header */}
                            <div className="p-4 bg-white border-b border-slate-50 flex items-center justify-between shadow-sm">
                                <div className="flex items-center gap-4">
                                    <button
                                        onClick={() => setSearchParams({})}
                                        className="md:hidden p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl"
                                    >
                                        <ChevronLeft size={24} />
                                    </button>
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center font-bold text-blue-600 overflow-hidden">
                                            {currentConv?.otherUser.avatar ? (
                                                <img src={currentConv.otherUser.avatar} alt="" className="w-full h-full object-cover" />
                                            ) : (
                                                <>{currentConv?.otherUser.name.charAt(0)}</>
                                            )}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-900 text-sm leading-none mb-1">{currentConv?.otherUser.name}</h3>
                                            <div className="flex items-center gap-1">
                                                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                                                <span className="text-[10px] font-bold text-green-600 uppercase tracking-widest">En ligne</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Message Feed */}
                            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
                                {loadingMessages && messages.length === 0 ? (
                                    <div className="h-full flex items-center justify-center"><Loader2 className="animate-spin text-blue-600" /></div>
                                ) : (
                                    messages.map((msg, idx) => {
                                        const isMe = msg.sender_id === user.user_id;
                                        const showTime = idx === 0 ||
                                            new Date(msg.created_at).getTime() - new Date(messages[idx - 1].created_at).getTime() > 300000;

                                        return (
                                            <div key={msg.message_id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                                                {showTime && (
                                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 self-center bg-white px-3 py-1 rounded-full shadow-sm border border-slate-100">
                                                        {format(new Date(msg.created_at), 'eeee d MMMM', { locale: fr })}
                                                    </span>
                                                )}
                                                <div className={`max-w-[80%] p-4 rounded-2xl text-sm font-medium shadow-sm transition-all hover:scale-[1.01] ${isMe
                                                        ? 'bg-blue-600 text-white rounded-tr-none'
                                                        : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'
                                                    }`}>
                                                    {msg.content}
                                                    <div className={`flex items-center gap-1 mt-1 text-[10px] ${isMe ? 'text-blue-100 justify-end' : 'text-slate-400'}`}>
                                                        {format(new Date(msg.created_at), 'HH:mm')}
                                                        {isMe && <CheckCheck size={12} />}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })
                                )}
                                <div ref={messagesEndRef} />
                            </div>

                            {/* Chat Input */}
                            <div className="p-4 bg-white border-t border-slate-50">
                                <form onSubmit={handleSendMessage} className="flex gap-3 bg-slate-50 p-2 rounded-2xl items-end border border-slate-100 focus-within:border-blue-200 transition-all focus-within:ring-4 focus-within:ring-blue-50/50">
                                    <textarea
                                        rows="1"
                                        placeholder="Écrivez votre message..."
                                        value={newMessage}
                                        onChange={(e) => setNewMessage(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' && !e.shiftKey) {
                                                e.preventDefault();
                                                handleSendMessage(e);
                                            }
                                        }}
                                        className="flex-1 bg-transparent border-none focus:ring-0 text-sm font-medium py-2 px-3 resize-none max-h-32 custom-scrollbar placeholder:text-slate-400"
                                    />
                                    <button
                                        type="submit"
                                        disabled={!newMessage.trim() || sending}
                                        className="p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 transition-all shadow-lg shadow-blue-200 active:scale-95 flex-shrink-0"
                                    >
                                        {sending ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
                                    </button>
                                </form>
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center text-center p-12 bg-slate-50/20">
                            <div className="w-24 h-24 bg-white rounded-3xl shadow-xl border border-slate-50 flex items-center justify-center text-blue-600 mb-6 animate-bounce-slow">
                                <MessageSquare size={48} />
                            </div>
                            <h3 className="text-2xl font-black text-slate-800 mb-2">Vos Conversations</h3>
                            <p className="text-slate-500 max-w-sm font-medium">Sélectionnez une discussion à gauche ou démarrez-en une nouvelle depuis le profil d'un talent.</p>
                            <div className="mt-8 flex gap-4">
                                <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center gap-2">
                                    <User size={24} className="text-blue-500" />
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Temps réel</span>
                                </div>
                                <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center gap-2">
                                    <Building2 size={24} className="text-indigo-500" />
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Professionnel</span>
                                </div>
                            </div>
                        </div>
                    )}
                </main>

            </div>
        </DashboardLayout>
    );
}
