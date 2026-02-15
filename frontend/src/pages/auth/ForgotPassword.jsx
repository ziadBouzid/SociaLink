import { useState } from "react";
import api from "../../api/axios";

export default function ForgotPassword() {

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {

      await api.post("/auth/forgot-password", { email });

      setSuccess("Un lien de réinitialisation a été envoyé à votre email");

    } catch (err) {

      setError(
        err.response?.data?.message ||
        "Erreur lors de l'envoi"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-8">

        <h2 className="text-2xl font-bold text-center mb-4">
          Mot de passe oublié
        </h2>

        <p className="text-sm text-slate-600 text-center mb-6">
          Entrez votre email pour recevoir un lien de réinitialisation
        </p>

        {error && (
          <div className="bg-red-100 text-red-600 p-3 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-100 text-green-700 p-3 rounded mb-4 text-sm">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="email"
            required
            placeholder="exemple@mail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-500"
          >
            {loading ? "Envoi..." : "Envoyer le lien"}
          </button>

        </form>

      </div>
    </div>
  );
}
