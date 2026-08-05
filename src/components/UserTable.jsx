import { useMemo, useState } from "react";
import {
  FaSort,
  FaSortUp,
  FaSortDown,
} from "react-icons/fa";

function UserTable({
  users,
  search,
  ageRange,
}) {
  const [sortField, setSortField] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  /* ================= Sort ================= */

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(
        sortOrder === "asc"
          ? "desc"
          : "asc"
      );
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  /* ================= Search + Filter ================= */

  const filteredUsers = useMemo(() => {

    const keyword = search.toLowerCase();

    const filtered = users.filter((user) => {

      const searchMatch =

        user.firstName
          .toLowerCase()
          .includes(keyword)

        ||

        user.lastName
          .toLowerCase()
          .includes(keyword)

        ||

        user.email
          .toLowerCase()
          .includes(keyword)

        ||

        user.gender
          .toLowerCase()
          .includes(keyword)

        ||

        user.phone.includes(keyword)

        ||

        String(user.age).includes(keyword);

      const ageMatch =

        user.age >= ageRange.min &&
        user.age <= ageRange.max;

      return searchMatch && ageMatch;

    });

    if (!sortField) {
      return filtered;
    }

    return [...filtered].sort((a, b) => {

      let valueA = a[sortField];
      let valueB = b[sortField];

      if (typeof valueA === "string") {
        valueA = valueA.toLowerCase();
        valueB = valueB.toLowerCase();
      }

      if (valueA < valueB)
        return sortOrder === "asc"
          ? -1
          : 1;

      if (valueA > valueB)
        return sortOrder === "asc"
          ? 1
          : -1;

      return 0;

    });

  }, [
    users,
    search,
    ageRange,
    sortField,
    sortOrder,
  ]);

  /* ================= Icons ================= */

  const sortIcon = (field) => {

    if (sortField !== field) {
      return <FaSort className="sortIcon" />;
    }

    return sortOrder === "asc"
      ? <FaSortUp className="sortIcon active" />
      : <FaSortDown className="sortIcon active" />;

  };
  const highlightText = (text) => {
  if (!search) return text;

  const regex = new RegExp(`(${search})`, "gi");

  return String(text)
    .split(regex)
    .map((part, index) =>
      part.toLowerCase() === search.toLowerCase() ? (
        <mark key={index}>{part}</mark>
      ) : (
        part
      )
    );
};

  return (

    <div className="tableContainer">

      <table className="userTable">

        <thead>

          <tr>

            <th>#</th>

            <th
              onClick={() =>
                handleSort("firstName")
              }
            >
              First Name
              {sortIcon("firstName")}
            </th>

            <th
              onClick={() =>
                handleSort("lastName")
              }
            >
              Last Name
              {sortIcon("lastName")}
            </th>

            <th
              onClick={() =>
                handleSort("age")
              }
            >
              Age
              {sortIcon("age")}
            </th>

                        <th
              onClick={() =>
                handleSort("gender")
              }
            >
              Gender
              {sortIcon("gender")}
            </th>

            <th
              onClick={() =>
                handleSort("email")
              }
            >
              Email
              {sortIcon("email")}
            </th>

            <th
              onClick={() =>
                handleSort("phone")
              }
            >
              Phone
              {sortIcon("phone")}
            </th>

          </tr>

        </thead>

        <tbody>

          {filteredUsers.length === 0 ? (

            <tr>

              <td
                colSpan="7"
                className="emptyRow"
              >
                No matching users found.
              </td>

            </tr>

          ) : (

            filteredUsers.map((user, index) => (

              <tr key={user.id}>

                <td>{index + 1}</td>

               <td>{highlightText(user.firstName)}</td>

               <td>{highlightText(user.lastName)}</td>

               <td>{user.age}</td>

               <td>{highlightText(user.gender)}</td>

               <td>{highlightText(user.email)}</td>

               <td>{highlightText(user.phone)}</td>
              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>

  );
}

export default UserTable;