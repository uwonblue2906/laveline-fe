import { useEffect, useState } from "react";
import EditService from "../../components/admin/EditService";
import AddService from "../../components/admin/AddService";
import Sidebar from "../../components/admin/Sidebar";
import { HiTrash } from "react-icons/hi";
import API from "../../services/api";

export default function ServiceAdmin() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      setLoading(true);
      const response = await API.get("/services");
      setServices(response.data.data);
    } catch (err) {
      setError("Failed to retrieve service data");
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (newService) => {
    try {
      const response = await API.post("/services", {
        name: newService.name,
        // \D : yg bkn angka, g : global atau cari smw
        price: parseInt(newService.price.replace(/\D/g, "")), // hapus smw yg bkn angka
        status: newService.status,
      });
      setServices([...services, response.data.data]);
    } catch (err) {
      alert("Failed to add service");
    }
  };

  const handleUpdate = async (updatedService) => {
    try {
      const response = await API.put(`/services/${updatedService.id}`, {
        name: updatedService.name,
        // \D : yg bkn angka, g : global atau cari smw
        price: parseInt(updatedService.price.replace(/\D/g, "")),
        status: updatedService.status,
      });
      setServices(
        services.map((s) =>
          // apakah data di update
          s.id === updatedService.id ? response.data.data : s,
        ),
      );
    } catch (err) {
      alert("Failed to update service");
    }
  };

  const handleDelete = async (id) => {
    // kalo klik cancel dia berhenti -> return
    if (!confirm("Are you sure you want to delete this service?")) return;
    try {
      await API.delete(`/services/${id}`);
      setServices(services.filter((s) => s.id !== id));
    } catch (err) {
      alert("Failed to delete service");
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen bg-[#f5f5f5]">
        <Sidebar />
        <div className="flex-1 flex justify-center items-center">
          <div className="text-gray-500">Loading services...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen bg-[#f5f5f5]">
        <Sidebar />
        <div className="flex-1 flex justify-center items-center">
          <div className="bg-red-100 text-red-700 p-4 rounded-xl">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#f5f5f5]">
      <Sidebar />

      <div className="flex-1 p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-[20px] font-semibold text-gray-800">Services</h1>
          {/* manggil fungsi handleadd melalui props onadd */}
          <AddService onAdd={handleAdd} />
        </div>

        <div className="bg-white rounded-2xl  border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b text-left">
                <th className="py-4 px-5 text-gray-500 font-medium">
                  Service Name
                </th>
                <th className="py-4 px-5 text-gray-500 font-medium">
                  Price/kg
                </th>
                <th className="py-4 px-5 text-gray-500 font-medium">Status</th>
                <th className="py-4 px-5 text-gray-500 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {services.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center py-8 text-gray-500">
                    There is no service yet
                  </td>
                </tr>
              ) : (
                services.map((service) => (
                  <tr key={service.id} className="hover:bg-gray-50">
                    <td className="py-4 px-5">{service.name}</td>
                    <td className="py-4 px-5">{formatPrice(service.price)}</td>
                    <td className="py-4 px-5">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          service.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {service.status}
                      </span>
                    </td>
                    <td className="py-4 px-5">
                      <div className="flex gap-2">
                        <EditService
                          serviceData={service}
                          onSave={handleUpdate} //kasih fungsi lwt onsave
                        />
                        <button
                          onClick={() => handleDelete(service.id)}
                          className="border border-gray-300 rounded-xl p-2 hover:bg-red-100"
                        >
                          <HiTrash className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
