import { useContext } from "react";
import DashboardLayout from "../DashboardLayout";
import { AuthContext } from "../../../auth/AuthContext";
import { Shield, Mail, Calendar, User, UserCheck } from "lucide-react";

export default function AdminProfile() {
    const { user } = useContext(AuthContext);

    return (
        <DashboardLayout>
            <div className="max-w-4xl mx-auto space-y-8 pb-10">

                <header>
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Mon Profil Administrateur</h1>
                    <p className="text-slate-500 mt-1 font-medium">Gestion de votre compte de supervision SociaLink.</p>
                </header>

                <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                    <div className="flex flex-col md:flex-row items-center gap-8 mb-8 pb-8 border-b border-slate-50">

                        {/* AVATAR STYLE */}
                        <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-br from-slate-800 to-black border-4 border-white shadow-xl flex items-center justify-center text-4xl font-black text-white uppercase transform -rotate-2">
                            {user?.email?.charAt(0)}
                        </div>

                        <div className="flex-1 text-center md:text-left space-y-1">
                            <h2 className="text-2xl font-black text-slate-900">Superviseur SociaLink</h2>
                            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">{user?.email}</p>
                            <div className="pt-2">
                                <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border bg-slate-900 text-white flex items-center gap-1 w-fit mx-auto md:mx-0">
                                    <Shield size={10} /> Accès Total
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-4">
                            <div className="p-3 bg-white rounded-xl shadow-sm text-blue-600">
                                <Mail size={20} />
                            </div>
                            <div>
                                <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Email</p>
                                <p className="font-bold text-slate-900">{user?.email}</p>
                            </div>
                        </div>

                        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-4">
                            <div className="p-3 bg-white rounded-xl shadow-sm text-indigo-600">
                                <Shield size={20} />
                            </div>
                            <div>
                                <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Rôle</p>
                                <p className="font-bold text-slate-900">Administrateur Système</p>
                            </div>
                        </div>

                        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-4">
                            <div className="p-3 bg-white rounded-xl shadow-sm text-green-600">
                                <Calendar size={20} />
                            </div>
                            <div>
                                <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Dernière Connexion</p>
                                <p className="font-bold text-slate-900">Aujourd'hui</p>
                            </div>
                        </div>

                        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-4">
                            <div className="p-3 bg-white rounded-xl shadow-sm text-amber-600">
                                <UserCheck size={20} />
                            </div>
                            <div>
                                <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Statut Compte</p>
                                <p className="font-bold text-slate-900">Actif & Sécurisé</p>
                            </div>
                        </div>
                    </div>
                </section>

            </div>
        </DashboardLayout>
    );
}
