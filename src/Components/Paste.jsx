import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeAllPastes } from '../Redux/pasteSlice';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { Edit, Eye, Trash2, Copy, Share2 } from "lucide-react";

function Paste() {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState('');
  const dispatch = useDispatch();

  const filterData = pastes.filter(
    (paste) => paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleDelete(pasteID) {
    dispatch(removeAllPastes(pasteID));
  }

  return (
    <div className="p-5 bg-black min-h-screen text-white">
      <input
        className='p-2 rounded-2xl w-full max-w-md border mb-5 bg-gray-900 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500'
        type="search"
        placeholder='Search here'
        onChange={(e) => setSearchTerm(e.target.value)}
        value={searchTerm}
      />

      <div className='flex flex-col gap-5'>
        {filterData.length > 0 &&
          filterData.map((paste) => (
            <div
              className='relative border rounded-lg p-4 shadow-sm bg-gray-900 text-white'
              key={paste?._id}
            >
              {/* Icon Toolbar (Top Right) */}
              <div className="absolute top-2 right-2 flex gap-2">
                {/* Edit */}
                <Link to={`/?pasteId=${paste?._id}`}>
                  <button className="p-2 rounded-full text-white hover:text-blue-500 transition-all duration-300 ease-in-out transform hover:scale-110">
                    <Edit className="w-5 h-5" />
                  </button>
                </Link>

                {/* View */}
                <Link to={`/pastes/${paste?._id}`}>
                  <button className="p-2 rounded-full text-white hover:text-indigo-500 transition-all duration-300 ease-in-out transform hover:scale-110">
                    <Eye className="w-5 h-5" />
                  </button>
                </Link>

                {/* Delete */}
                <button
                  onClick={() => handleDelete(paste?._id)}
                  className="p-2 rounded-full text-white hover:text-red-500 transition-all duration-300 ease-in-out transform hover:scale-110"
                >
                  <Trash2 className="w-5 h-5" />
                </button>

                {/* Copy */}
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(paste?.content);
                    toast.success('Copied to clipboard');
                  }}
                  className="p-2 rounded-full text-white hover:text-yellow-500 transition-all duration-300 ease-in-out transform hover:scale-110"
                >
                  <Copy className="w-5 h-5" />
                </button>

                {/* Share */}
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(`${paste.title}\n\n${paste.content}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button className="p-2 rounded-full text-white hover:text-green-500 transition-all duration-300 ease-in-out transform hover:scale-110">
                    <Share2 className="w-5 h-5" />
                  </button>
                </a>
              </div>

              {/* Content */}
              <div className="font-semibold text-lg mb-2">{paste.title}</div>
              <div className="text-white relative">
                {paste.content}

                {/* Copy icon inside content box (top-right) */}
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(paste?.content);
                    toast.success('Copied to clipboard');
                  }}
                  className="absolute top-1 right-1 p-1 rounded-full text-white hover:text-yellow-500 transition-all duration-300 ease-in-out transform hover:scale-110"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>

              <div className="text-sm text-gray-400 mt-2">{paste.createdAt}</div>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Paste;
