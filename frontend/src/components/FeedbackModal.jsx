import { useState } from "react";
import { Star, X, MessageSquare, Send, Loader2 } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createFeedback } from "../api/feedback.api";

export default function FeedbackModal({ isOpen, onClose, applicationId, missionTitle, workerName }) {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [content, setContent] = useState("");
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: createFeedback,
        onSuccess: () => {
            queryClient.invalidateQueries(["establishmentMissions"]);
            onClose();
            setRating(0);
            setContent("");
        }
    });

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (rating === 0) return alert("Veuillez sélectionner une note");
        mutation.mutate({
            application_id: applicationId,
            rating,
            content
        });
    };

    return (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
            <div className="bg-white rounded-[40px] shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-300">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white relative">
                    <button
                        onClick={onClose}
                        className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full transition-colors"
                    >
                        <X size={24} />
                    </button>
                    <div className="space-y-2">
                        <h2 className="text-3xl font-black tracking-tight">Évaluer la mission</h2>
                        <p className="text-blue-100 font-medium">"{missionTitle}" avec <span className="font-black text-white">{workerName}</span></p>
                    </div>
                </div>

                {/* Body */}
                <form onSubmit={handleSubmit} className="p-10 space-y-8">
                    {/* Rating Section */}
                    <div className="space-y-4 text-center">
                        <p className="text-slate-500 font-bold text-xs uppercase tracking-widest">Votre niveau de satisfaction</p>
                        <div className="flex justify-center gap-3">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    onClick={() => setRating(star)}
                                    onMouseEnter={() => setHover(star)}
                                    onMouseLeave={() => setHover(0)}
                                    className="focus:outline-none transform transition-transform hover:scale-125 active:scale-90"
                                >
                                    <Star
                                        size={44}
                                        className={`transition-all duration-200 ${(hover || rating) >= star
                                                ? "fill-yellow-400 text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.4)]"
                                                : "text-slate-200"
                                            }`}
                                    />
                                </button>
                            ))}
                        </div>
                        <p className="text-sm font-black text-slate-400 italic">
                            {rating === 1 && "Très déçu"}
                            {rating === 2 && "Déçu"}
                            {rating === 3 && "Satisfait"}
                            {rating === 4 && "Très satisfait"}
                            {rating === 5 && "Excellent !"}
                        </p>
                    </div>

                    {/* Comment Section */}
                    <div className="space-y-3">
                        <label className="flex items-center gap-2 text-slate-800 font-black text-sm uppercase tracking-wider">
                            <MessageSquare size={18} className="text-blue-500" /> Votre commentaire
                        </label>
                        <textarea
                            required
                            rows={4}
                            className="w-full p-6 bg-slate-50 border-2 border-slate-100 rounded-3xl outline-none focus:border-blue-500 focus:bg-white transition-all resize-none text-slate-700 font-medium leading-relaxed"
                            placeholder="Partagez votre expérience sur cette mission..."
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                        />
                    </div>

                    {/* Actions */}
                    <div className="flex gap-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-4 bg-slate-100 text-slate-500 font-black rounded-2xl hover:bg-slate-200 transition-colors"
                        >
                            Annuler
                        </button>
                        <button
                            type="submit"
                            disabled={mutation.isPending || rating === 0}
                            className="flex-[2] py-4 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-blue-200 transition-all hover:translate-y-[-2px] active:translate-y-0"
                        >
                            {mutation.isPending ? (
                                <Loader2 className="animate-spin" size={20} />
                            ) : (
                                <>Envoyer l'avis <Send size={18} /></>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
