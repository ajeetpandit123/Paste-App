import React from 'react';
import { useSelector } from 'react-redux';
import { Copy } from 'lucide-react';
import toast from 'react-hot-toast';

function HomeReadOnly() {
  const allPastes = useSelector((state) => state.paste.pastes);

  if (!allPastes || allPastes.length === 0) {
    return (
      <div className="bg-black min-h-screen flex items-center justify-center text-white">
        No pastes available
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen text-white p-5">
      {allPastes.map((paste) => (
        <div
          key={paste._id}
          className="relative border border-gray-700 rounded-2xl p-5 mb-5 shadow-lg bg-gray-900"
        >
          {/* Mac-style top-left buttons */}
          <div className="flex gap-2 absolute top-2 left-2">
            <span className="w-3 h-3 rounded-full bg-red-500"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
          </div>

          {/* Title and copy button */}
          <div className="flex justify-between items-center mb-4">
            <input
              type="text"
              value={paste.title}
              disabled
              className="bg-gray-900 text-white font-bold text-lg rounded p-2 w-full"
              placeholder="Title"
            />
            <button
              onClick={() => {
                navigator.clipboard.writeText(paste.content);
                toast.success("Copied to clipboard");
              }}
              className="ml-3 p-2 rounded-full text-white hover:text-blue-400 transition-all duration-300 ease-in-out transform hover:scale-110"
            >
              <Copy className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <textarea
            value={paste.content}
            disabled
            className="w-full rounded-2xl p-4 bg-gray-800 text-white resize-none"
            rows={10}
            placeholder="Content"
          />

          {/* Create button */}
          <div className="flex justify-end mt-3">
            <button className="bg-blue-300 text-black px-4 py-2 rounded-lg font-semibold hover:bg-blue-400 transition-all duration-300">
              Create
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default HomeReadOnly;
