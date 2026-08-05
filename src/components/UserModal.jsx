import { useEffect } from "react";
import { FaTimes, FaUserPlus } from "react-icons/fa";
import UserForm from "./UserForm";

function UserModal({ users, setUsers, closeModal }) {

  useEffect(() => {

    const handleEscape = (e) => {
      if (e.key === "Escape") {
        closeModal();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };

  }, [closeModal]);

  return (

    <div
      className="modalOverlay"
      onClick={closeModal}
    >

      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
      >

        <div className="modalHeader">

          <h2>
            <FaUserPlus />
            Add New User
          </h2>

          <button
            className="closeBtn"
            onClick={closeModal}
          >
            <FaTimes />
          </button>

        </div>

        <UserForm
          users={users}
          setUsers={setUsers}
          closeModal={closeModal}
        />

      </div>

    </div>

  );
}

export default UserModal;