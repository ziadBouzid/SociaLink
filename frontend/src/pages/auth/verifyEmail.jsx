import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { useLocation } from "react-router-dom";

export default function VerifyEmail() {
  const navigate = useNavigate();

  const location = useLocation();
  const email = location.state?.email;

  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
  if (cooldown <= 0) return;

  const timer = setInterval(() => {
    setCooldown((prev) => prev - 1);
  }, 1000);

  return () => clearInterval(timer);
}, [cooldown]);

   if (!email) {
    navigate("/register");
  }

  const handleResend = async () => {
  try {
    setError("");
    setSuccess("");

    await api.post("/auth/resend-verification-code", {
      email,
    });

    setSuccess("Nouveau code envoyé");
    setCooldown(30); // 30 secondes cooldown

  } catch (err) {
    setError(
      err.response?.data?.message ||
      "Erreur lors de l'envoi du code"
    );
  }
};

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (code.length !== 6) {
      return setError("Le code doit contenir 6 chiffres");
    }

    try {
      setLoading(true);

      await api.post("/auth/verify-email", {
        email,
        code,
      });

      setSuccess("Email vérifié avec succès");

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Code invalide ou expiré"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-8">

        {/* Title */}
        <h2 className="text-2xl font-bold text-slate-900 text-center mb-3">
          Vérification Email
        </h2>

        <p className="text-sm text-slate-600 text-center mb-6">
          Entrez le code reçu par email pour activer votre compte.
        </p>

        {/* Error */}
        {error && (
          <div className="bg-red-100 text-red-600 text-sm p-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Success */}
        {success && (
          <div className="bg-green-100 text-green-700 text-sm p-3 rounded mb-4">
            {success}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

      

          {/* Code */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Code de vérification
            </label>
            <input
              type="text"
              required
              maxLength="6"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="123456"
              className="input text-center tracking-widest text-lg"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="
              w-full py-3
              bg-blue-600
              text-white
              font-semibold
              rounded-lg
              hover:bg-blue-700
              transition
              disabled:bg-blue-300
            "
          >
            {loading ? "Vérification..." : "Confirmer"}
          </button>

          <div className="text-center mt-4">

            <button
                type="button"
                onClick={handleResend}
                disabled={cooldown > 0}
                className="
                text-sm font-semibold text-primary
                hover:underline
                disabled:text-slate-400
                disabled:cursor-not-allowed
                "
            >
                {cooldown > 0
                ? `Renvoyer le code dans ${cooldown}s`
                : "Renvoyer le code"}
            </button>

            </div>

        </form>

      </div>
    </div>
  );
}
