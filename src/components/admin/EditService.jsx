import { useState } from "react";
import { HiOutlinePencilAlt } from "react-icons/hi";

export default function EditService({ serviceData, onSave }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(serviceData.name);
  const [price, setPrice] = useState(
    `Rp ${serviceData.price.toLocaleString()}`,
  );
  const [status, setStatus] = useState(serviceData.status);

  const handleSave = () => {
    const updateService = {
      ...serviceData,
      name,
      price,
      status,
    };
    onSave(updateService);
    setOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="border border-gray-300 rounded-xl p-2 hover:bg-gray-100"
      >
        <HiOutlinePencilAlt className="w-4 h-4" />
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white w-96 rounded-2xl p-6">
            <h1 className="text-xl font-semibold mb-5">Edit Service</h1>

            <div className="mb-4">
              <label className="text-sm text-gray-600">Service Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-4 py-2 mt-1 outline-none focus:border-[#185FA5]"
              />
            </div>

            <div className="mb-4">
              <label className="text-sm text-gray-600">Price/kg</label>
              <input
                type="text"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-4 py-2 mt-1 outline-none focus:border-[#185FA5]"
              />
            </div>

            <div className="mb-5">
              <label className="text-sm text-gray-600">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-4 py-2 mt-1 outline-none focus:border-[#185FA5]"
              >
                <option value="Active">Active</option>
                <option value="Non-active">Non-active</option>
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
                className="bg-[#185FA5] text-white px-4 py-2 rounded-xl hover:bg-[#154f89]"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
