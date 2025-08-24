import React, { useEffect, useState } from 'react'
import Navbar from '../../components/Navbar/Navbar'
import NoteCard from '../../components/Cards/NoteCard'
import { MdAdd } from 'react-icons/md'
import moment from "moment"
import AddEditNotes from './AddEditNotes'
import Modal from "react-modal"
import { useNavigate } from 'react-router-dom'
import axiosInstance from '../../utils/axiosInstance'
import Toast from '../../components/ToastMessage/Toast.jsx'

const Home = () => {

  const [openAddEditModal, setOpenAddEditModal] = useState({
    isShown: false,
    type: "add",
    data: null,
  });

  const [showToastMsg, setShowToastMsg] = useState({
    isShown: false,
    message: "",
    type: "add"
  });

  const [allNotes, setAllNotes] = useState([]);
  const [userInfo, setUserInfo] = useState(null);

  const [isSearch, setIsSearch] = useState(false);


  const navigate = useNavigate();

  //Handle editing notes
  const handleEdit = (noteDetails) => {
    setOpenAddEditModal({isShown: true, data: noteDetails, type: "edit"})
  }

  const handleCloseToast = () => {
    setShowToastMsg ({
      isShown: false,
      message: "" 
    });
  }

    const showToastMessage = (message, type) => {
    setShowToastMsg ({
      isShown: true,
      message: message,
      type
    });
  }

  //Get user info
  const getUserInfo = async () => {
    try {
      const response = await axiosInstance.get("/get-user");
      if (response.data && response.data.user) {
        setUserInfo(response.data.user);
      }
    } catch (error) {
      if (error.response.status === 401) {
        localStorage.clear();
        navigate("/login");
      }
    }
  }

  //Get all notes
  const getAllNotes = async () => {
    try {
      const response = await axiosInstance.get("/get-all-notes");

      if (response.data && response.data.notes) {
        setAllNotes(response.data.notes);
      }
    } catch (error) {
      console.log("An unexpexted error occured. Please try again.");
    }
  }

  const deleteNote = async (data) => {
  const noteId = data._id;

  // Optimistically remove from state immediately
  setAllNotes(prevNotes => prevNotes.filter(note => note._id !== noteId));

  showToastMessage("Note deleted successfully!", "delete");

  try {
    const response = await axiosInstance.delete("/delete-note/" + noteId);

    if (response.data && response.data.error) {
      // If backend fails, revert the UI
      getAllNotes();
      showToastMessage("Failed to delete note.", "delete");
    }
  } catch (error) {
    console.log("An unexpected error occurred.");
    // Revert in case of error
    getAllNotes();
  }
};

  //Search for a note
  const onSearchNote = async (query) => {
    try {
      const response = await axiosInstance.get("/search-notes/", {
        params: { query }});

      if (response.data && response.data.notes) {
        setIsSearch(true);
        setAllNotes(response.data.notes);
      }
    } catch (error) {
      console.log("An unexpexted error occured. Please try again.");
    }
  }

  //Update isPinned status
  const updateIsPinned = async (noteData) => {
  const noteId = noteData._id;
  const newPinnedState = !noteData.isPinned;

  // Update UI immediately
  setAllNotes(prevNotes =>
    prevNotes.map(note =>
      note._id === noteId ? { ...note, isPinned: newPinnedState } : note
    )
  );

  showToastMessage(
    newPinnedState ? "Note pinned successfully!" : "Note unpinned successfully!",
    "pin"
  );

  try {
    const response = await axiosInstance.put("/update-note-pinned/" + noteId, {
      isPinned: newPinnedState
    });

    if (response.data && response.data.error) {
      // revert if backend failed
      getAllNotes();
      showToastMessage("Failed to update pin status.", "error");
    }
  } catch (error) {
    console.log(error);
    // revert in case of error
    getAllNotes();
  }
};

  const handleClearSearch = () => {
    setIsSearch(false);
    getAllNotes();
  }

  useEffect(() => {
    getAllNotes()
    getUserInfo()

    return () => {

    }
  }, [])

  return (
    <>
      <Navbar userInfo={userInfo} onSearchNote = {onSearchNote} handleClearSearch = {handleClearSearch}/>

      <div className='container mx-auto'>
        <div className='grid grid-cols-3 gap-4 mt-8'>
          {allNotes.map((item, index) => (
            <NoteCard
              key={item._id}
              title={item.title}
              date={moment(item.createdOn).format("Do MMM YYYY")}
              content={item.content}
              tags={item.tags}
              isPinned={item.isPinned}
              onEdit={() => handleEdit(item)}
              onDelete={() => deleteNote(item)}
              onPinNote={() => {updateIsPinned(item)}}
            />
          ))}
        </div>
      </div>

      <button className='w-16 h-16 flex items-center transition ease-in-out justify-center rounded-2xl bg-primary hover:bg-blue-600 absolute right-10 bottom-10' onClick={() => {
        setOpenAddEditModal({ isShown: true, type: "add", data: null })
      }}>
        <MdAdd className='text-[32px] text-white' />
      </button>

      <Modal
        isOpen={openAddEditModal.isShown}
        onRequestClose={() => { }}
        style={{
          overlay: {
            backgroundColor: "rgba(0, 0, 0, 0.2)"
          }
        }}
        contentLabel=""
        className="w-[40%] max-h-3/4 bg-white rounded-md mx-auto mt-14 p-5 overflow-hidden"
      >

        <AddEditNotes
          type={openAddEditModal.type}
          noteData={openAddEditModal.data}
          onClose={() => {
            setOpenAddEditModal({ isShown: false, type: "add", data: null })
          }}
          showToastMessage = {showToastMessage}
          getAllNotes = {getAllNotes}
        />
      </Modal>

          <Toast
            isShown={showToastMsg.isShown}
            message={showToastMsg.message}
            type={showToastMsg.type}
            onClose={handleCloseToast}
          />
    </>
  )
}

export default Home
