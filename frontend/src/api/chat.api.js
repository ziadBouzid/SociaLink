import api from "./axios";

export const getOrCreateConversation = (worker_id, establishment_id) => {
    return api.post("/chat/conversations", { worker_id, establishment_id });
};

export const getMyConversations = () => {
    return api.get("/chat/conversations");
};

export const getConversationMessages = (id) => {
    return api.get(`/chat/conversations/${id}/messages`);
};

export const sendMessage = (conversation_id, content) => {
    return api.post("/chat/messages", { conversation_id, content });
};
