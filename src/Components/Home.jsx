import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { addPastes, updateToPastes } from "../Redux/pasteSlice";
import { Copy } from "lucide-react"; // Icon for copy

function Home() {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.pastes);

  useEffect(() => {
    if (pasteId) {
      const paste = allPastes.find((p) => p._id === pasteId);
      if (paste) {
        setTitle(paste.title);
        setValue(paste.content);
      }
    }
  }, [pasteId, allPastes]);

  function createPaste() {
    if (!title.trim() || !value.trim()) {
      alert("Title and content cannot be empty!");
      return;
    }

    let paste = {
      title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };

    if (pasteId) {
      const existingPaste = allPastes.find((p) => p._id === pasteId);
      paste = {
        ...paste,
        createdAt: existingPaste?.createdAt || paste.createdAt,
      };
      dispatch(updateToPastes(paste));
    } else {
      dispatch(addPastes(paste));
      setTitle("");
      setValue("");
    }

    setSearchParams({});
  }

  // Copy content to clipboard
  function copyToClipboard() {
    navigator.clipboard.writeText(value);
    alert("Content copied!");
  }

  return (
    <div className="min-h-screen bg-black text-white p-6 flex flex-col items-center">
      {/* Title input + button */}
      <div className="flex flex-row gap-4 w-[800px]">
        <input
          className="bg-black text-beige border border-gray-600 p-2 w-full rounded-md focus:outline-none"
          type="text"
          placeholder="Enter Title here"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button
          onClick={createPaste}
          className="px-4 py-2 rounded-md bg-blue-400 hover:bg-blue-500 whitespace-nowrap"
        >
         
            {pasteId ? "Update my paste" : "Create my paste"}
        </button>
      </div>

      {/* Macbook style content box */}
      <div className="bg-[#1e1e1e] rounded-2xl mt-6 w-[800px] shadow-lg relative">
        {/* Top bar with mac buttons + copy */}
        <div className="flex justify-between items-center px-4 py-2 bg-[#2a2a2a] rounded-t-2xl">
          {/* Mac buttons */}
          <div className="flex gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
          </div>

          {/* Copy icon */}
          <button
            onClick={copyToClipboard}
            className="text-gray-400 hover:text-white"
            title="Copy content"
          >
            <Copy size={18} />
          </button>
        </div>

        {/* Textarea */}
        <textarea
          className="rounded-b-2xl w-full bg-[#1e1e1e] text-white p-4 focus:outline-none"
          value={value}
          placeholder="Enter content here"
          onChange={(e) => setValue(e.target.value)}
          rows={20}
        />
      </div>
    </div>
  );
}

export default Home;
