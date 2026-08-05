import { useState } from "react";
import { FaUsers, FaUserPlus } from "react-icons/fa";

import UserModal from "./components/UserModal";
import SearchBar from "./components/SearchBar";
import AgeSlider from "./components/AgeSlider";
import UserTable from "./components/UserTable";

function App() {
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser] = useState(null);

  const [search, setSearch] = useState("");

  const [ageRange, setAgeRange] = useState({
    min: 18,
    max: 70,
  });

  return (
    <div className="container">

      <header className="header">

        <div>
          <h1>
            <FaUsers />
            User Management System
          </h1>

          <p>Manage users efficiently and effectively</p>
        </div>

        <button
          className="addBtn"
          onClick={() => {
            setEditUser(null);
            setShowModal(true);
          }}
        >
          <FaUserPlus />
          Add New User
        </button>

      </header>

      <div className="filterSection">

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <AgeSlider
          ageRange={ageRange}
          setAgeRange={setAgeRange}
        />

      </div>

      {showModal && (
        <UserModal
          users={users}
          setUsers={setUsers}
          editUser={editUser}
          setEditUser={setEditUser}
          closeModal={() => {
            setShowModal(false);
            setEditUser(null);
          }}
        />
      )}

      <UserTable
        users={users}
        setUsers={setUsers}
        search={search}
        ageRange={ageRange}
        setShowModal={setShowModal}
        setEditUser={setEditUser}
      />

    </div>
  );
}

export default App;