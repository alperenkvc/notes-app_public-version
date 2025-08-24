import React, { useEffect, useState } from "react";
import { LuCheck } from "react-icons/lu";
import { MdDeleteOutline } from "react-icons/md";

const Toast = ({ isShown, message, type, onClose, duration = 3000 }) => {
  const [visible, setVisible] = useState(false);
  const [currentType, setCurrentType] = useState(type);
  const [currentMessage, setCurrentMessage] = useState(message);

  useEffect(() => {
    if (isShown) {
      // Save current type/message to prevent flashing wrong icon during exit
      setCurrentType(type);
      setCurrentMessage(message);

      setVisible(true);

      const timer = setTimeout(() => {
        setVisible(false);
        onClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [isShown, type, message, duration, onClose]);

  const isDelete = currentType === "delete";

  // Only render when entering or visible
  if (!isShown && !visible) return null;

  return (
    <div
      className={`fixed top-20 right-6 z-50 transition-all duration-500 transform ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-6"
      }`}
    >
      <div
        className={`relative min-w-52 bg-white border shadow-2xl rounded-md 
          after:w-[5px] after:h-full ${
            isDelete ? "after:bg-red-500" : "after:bg-green-500"
          } after:absolute after:left-0 after:top-0 after:rounded-t-lg`}
      >
        <div className="flex items-center gap-3 py-3 px-4">
          <div
            className={`w-10 h-10 flex items-center justify-center rounded-full ${
              isDelete ? "bg-red-50" : "bg-green-50"
            }`}
          >
            {isDelete ? (
              <MdDeleteOutline className="text-xl text-red-500" />
            ) : (
              <LuCheck className="text-xl text-green-500" />
            )}
          </div>

          <p className="text-sm text-slate-800">{currentMessage}</p>

          <button
            onClick={() => {
              setVisible(false);
              onClose();
            }}
            className="ml-4 text-slate-500 hover:text-slate-700 font-bold"
          >
            ✖
          </button>
        </div>
      </div>
    </div>
  );
};

export default Toast;
