import { useState } from "react";
import { HiOutlinePencilAlt, HiOutlineTrash } from "react-icons/hi";
import API from "../../services/api";

export default function EditOrder({ order, onSave, onDelete }) {
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [status, setStatus] = useState(order.status);
  const [loading, setLoading] = useState(false);

  const customerName = order.User?.name || order.customer || "-";
  const serviceName = order.Service?.name || order.service || "-";

  const handleSave = async () => {
    setLoading(true);
    try {
      const response = await API.put(`/orders/${order.id}`, { status });
      onSave(response.data.data);
      setOpen(false);
    } catch (err) {
      alert("Failed to update status");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      await API.delete(`/orders/${order.id}`);
      if (onDelete) onDelete(order.id);
      setOpenDelete(false);
    } catch (err) {
      alert("Failed to delete order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="flex gap-2">
        <button
          onClick={() => setOpen(true)}
          className="border border-gray-300 rounded-xl p-2 hover:bg-gray-100"
        >
          <HiOutlinePencilAlt className="w-4 h-4 text-gray-700" />
        </button>

        <button
          onClick={() => setOpenDelete(true)}
          className="border border-red-300 rounded-xl p-2 hover:bg-red-100"
        >
          <HiOutlineTrash className="w-4 h-4 text-red-600" />
        </button>
      </div>
      {open && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white w-96 rounded-2xl p-6">
            <h1 className="text-xl font-semibold mb-5">Edit Order</h1>

            <div className="mb-4">
              <label className="text-sm text-gray-600">Order ID</label>
              <input
                type="text"
                value={order.code || "-"}
                disabled
                className="w-full border border-gray-300 rounded-xl px-4 py-2 mt-1 bg-gray-100"
              />
            </div>

            <div className="mb-4">
              <label className="text-sm text-gray-600">Customer</label>
              <input
                type="text"
                value={customerName}
                disabled
                className="w-full border border-gray-300 rounded-xl px-4 py-2 mt-1 bg-gray-100"
              />
            </div>

            <div className="mb-4">
              <label className="text-sm text-gray-600">Service</label>
              <input
                type="text"
                value={serviceName}
                disabled
                className="w-full border border-gray-300 rounded-xl px-4 py-2 mt-1 bg-gray-100"
              />
            </div>

            <div className="mb-5">
              <label className="text-sm text-gray-600">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-4 py-2 mt-1 outline-none focus:border-[#185FA5]"
              >
                <option value="Received">Received</option>
                <option value="Processing">Processing</option>
                <option value="Ready Pickup">Ready Pickup</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setOpen(false)}
                className="border border-gray-300 px-4 py-2 rounded-xl hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={loading}
                className="bg-[#185FA5] text-white px-4 py-2 rounded-xl hover:bg-[#154f89] disabled:opacity-50"
              >
                {loading ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}

      {openDelete && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white w-96 rounded-2xl p-6">
            <h1 className="text-xl font-semibold mb-2">Delete Order</h1>
            <p className="text-gray-500 mb-5">
              Are you sure you want to delete the order <b>{order.code}</b>?
              <br />
              Deleted data cannot be recovered
            </p>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setOpenDelete(false)}
                className="border border-gray-300 px-4 py-2 rounded-xl hover:bg-gray-100"
              >
                Batal
              </button>
              <button
                onClick={handleDelete}
                disabled={loading}
                className="bg-red-600 text-white px-4 py-2 rounded-xl hover:bg-red-700 disabled:opacity-50"
              >
                {loading ? "Delete..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
