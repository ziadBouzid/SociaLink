import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { fetchCities } from "../../api/city.api";
import { fetchSpecialities } from "../../api/speciality.api";
import { createMission } from "../../api/mission.api";
import DashboardLayout from "./DashboardLayout";

export default function CreateMission() {

  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [cities, setCities] = useState([]);
  const [specialities, setSpecialities] = useState([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    budget: "",
    city_id: "",
    start_date: "",
    end_date: "",
    speciality_ids: []
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCities().then(res => setCities(res.data.data));
    fetchSpecialities().then(res => setSpecialities(res.data.data));
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSpecialityToggle = (id) => {
    setForm((prev) => ({
      ...prev,
      speciality_ids: prev.speciality_ids.includes(id)
        ? prev.speciality_ids.filter(s => s !== id)
        : [...prev.speciality_ids, id]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await createMission(form);
      queryClient.invalidateQueries(["my-missions"]);
      navigate("/dashboard/establishment/missions");

    } catch (err) {

      alert(
        err.response?.data?.message ||
        "Erreur création mission"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl">

        <h1 className="text-2xl font-bold mb-6">
          Créer une mission
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow-sm border space-y-5"
        >

          <input
            name="title"
            placeholder="Titre mission"
            value={form.title}
            onChange={handleChange}
            className="input"
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            className="input h-32"
          />

          <input
            type="number"
            name="budget"
            placeholder="Budget"
            value={form.budget}
            onChange={handleChange}
            className="input"
            required
          />

          <select
            name="city_id"
            value={form.city_id}
            onChange={handleChange}
            className="input"
            required
          >
            <option value="">Choisir ville</option>
            {cities.map(city => (
              <option key={city.city_id} value={city.city_id}>
                {city.name}
              </option>
            ))}
          </select>

          <div className="grid grid-cols-2 gap-4">

            <input
              type="date"
              name="start_date"
              value={form.start_date}
              onChange={handleChange}
              className="input"
              required
            />

            <input
              type="date"
              name="end_date"
              value={form.end_date}
              onChange={handleChange}
              className="input"
              required
            />

          </div>

          {/* SPECIALITIES */}

          <div>

            <p className="font-medium mb-2">
              Spécialités requises
            </p>

            <div className="grid grid-cols-2 gap-3">

              {specialities.map(spec => (

                <label
                  key={spec.speciality_id}
                  className="flex items-center gap-2 text-sm"
                >
                  <input
                    type="checkbox"
                    checked={form.speciality_ids.includes(spec.speciality_id)}
                    onChange={() =>
                      handleSpecialityToggle(spec.speciality_id)
                    }
                  />

                  {spec.name}

                </label>

              ))}

            </div>

          </div>

          <button
            disabled={loading}
            className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-500"
          >
            {loading ? "Création..." : "Créer mission"}
          </button>

        </form>

      </div>
    </DashboardLayout>);

}
