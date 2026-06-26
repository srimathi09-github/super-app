import { useEffect, useState } from "react";

function NotesWidget() {
  const [note, setNote] = useState("");

  useEffect(() => {
    const savedNote = localStorage.getItem("notes");
    if (savedNote) {
      setNote(savedNote);
    }
  }, []);

  const handleChange = (e) => {
    setNote(e.target.value);
    localStorage.setItem("notes", e.target.value);
  };

  return (
    <div className="w-[230px] h-[355px] bg-[#F6C453] rounded-[22px] overflow-hidden shadow-lg">

      {/* Header */}

      <div className="px-5 pt-5 pb-3">

        <h2 className="text-black text-[24px] font-bold">
          All notes
        </h2>

      </div>

      {/* Notes */}

      <div className="px-5 pb-5">

        <textarea
          value={note}
          onChange={handleChange}
          placeholder="This is how I am going to learn MERN Stack in the next 3 months."
          className="
            w-full
            h-[265px]
            bg-transparent
            resize-none
            outline-none
            text-[15px]
            leading-7
            text-[#1E1E1E]
            placeholder:text-[#444]
          "
        />

      </div>

    </div>
  );
}

export default NotesWidget;