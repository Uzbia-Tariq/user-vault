import { Formik, Form, Field, ErrorMessage } from "formik";
import { FaSave } from "react-icons/fa";
import { userSchema } from "../validation/userSchema";

function UserForm({ users, setUsers, closeModal }) {
  const initialValues = {
    firstName: "",
    lastName: "",
    age: "",
    gender: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  };

  const handleSubmit = (values, { resetForm }) => {
    const newUser = {
      id: Date.now(),
      firstName: values.firstName,
      lastName: values.lastName,
      age: Number(values.age),
      gender: values.gender,
      email: values.email,
      phone: values.phone,
    };

    setUsers([...users, newUser]);

    resetForm();

    closeModal();
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={userSchema}
      onSubmit={handleSubmit}
    >
      <Form className="userForm">
        {/* Row 1 */}

        <div className="formGroup">
          <label>
            First Name <span>*</span>
          </label>

          <Field
            name="firstName"
            placeholder="Enter first name"
          />

          <ErrorMessage
            name="firstName"
            component="small"
            className="error"
          />
        </div>

        <div className="formGroup">
          <label>
            Last Name <span>*</span>
          </label>

          <Field
            name="lastName"
            placeholder="Enter last name"
          />

          <ErrorMessage
            name="lastName"
            component="small"
            className="error"
          />
        </div>

        {/* Row 2 */}

        <div className="formGroup">
          <label>
            Age <span>*</span>
          </label>

          <Field
            type="number"
            name="age"
            placeholder="18 - 70"
          />

          <ErrorMessage
            name="age"
            component="small"
            className="error"
          />
        </div>

        <div className="formGroup">
          <label>
            Gender <span>*</span>
          </label>

          <Field
            as="select"
            name="gender"
          >
            <option value="">
              Select Gender
            </option>

            <option value="Male">
              Male
            </option>

            <option value="Female">
              Female
            </option>
          </Field>

          <ErrorMessage
            name="gender"
            component="small"
            className="error"
          />
        </div>

        {/* Row 3 */}

        <div className="formGroup">
          <label>
            Email <span>*</span>
          </label>

          <Field
            type="email"
            name="email"
            placeholder="Enter email"
          />

          <ErrorMessage
            name="email"
            component="small"
            className="error"
          />
        </div>

        <div className="formGroup">
          <label>
            Phone <span>*</span>
          </label>

          <Field
            name="phone"
            placeholder="03XXXXXXXXX"
          />

          <ErrorMessage
            name="phone"
            component="small"
            className="error"
          />
        </div>

        {/* Row 4 */}

        <div className="formGroup">
          <label>
            Password <span>*</span>
          </label>

          <Field
            type="password"
            name="password"
            placeholder="Enter password"
          />

          <ErrorMessage
            name="password"
            component="small"
            className="error"
          />
        </div>

        <div className="formGroup">
          <label>
            Confirm Password <span>*</span>
          </label>

          <Field
            type="password"
            name="confirmPassword"
            placeholder="Confirm password"
          />

          <ErrorMessage
            name="confirmPassword"
            component="small"
            className="error"
          />
        </div>

        <div className="buttonArea">
          <button
            type="button"
            className="cancelBtn"
            onClick={closeModal}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="saveBtn"
          >
            <FaSave />
            Save User
          </button>
        </div>
      </Form>
    </Formik>
  );
}

export default UserForm;