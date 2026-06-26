import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useStore from "../store/useStore";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

function RegistrationForm() {
  const navigate = useNavigate();

  const setUser = useStore(
    (state) => state.setUser
  );

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    mobile: "",
    agreed: false,
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Valid email required";
    }

    if (!/^\d{10}$/.test(formData.mobile)) {
      newErrors.mobile =
        "Enter valid mobile number";
    }

    if (!formData.agreed) {
      newErrors.agreed = "Accept terms";
    }

    setErrors(newErrors);

    return (
      Object.keys(newErrors).length === 0
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    setUser(formData);
    navigate("/categories");
  };

  const inputStyle = `
  w-full
  h-14
  bg-[#1E1E1E]
  text-white
  placeholder:text-gray-400
  rounded-xl
  border
  border-[#2A2A2A]
  outline-none
  pl-12
  focus:border-purple-500
  transition-all
  duration-300
`;

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3"
    >
      {/* Name */}
      <div className="relative">
        <FaUser
          className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
          size={18}
        />

        <input
          type="text"
          placeholder="Name"
          className={`${inputStyle}`}
          style={{ paddingLeft: '48px' }}
          value={formData.name}
          onChange={(e) =>
            setFormData({
              ...formData,
              name: e.target.value,
            })
          }
        />
      </div>

      <p className="text-red-500 text-sm">
        {errors.name}
      </p>

      {/* Username */}
      <div className="relative">
        <FaUser
          className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
          size={18}
        />

        <input
          type="text"
          placeholder="Username"
          className={inputStyle}
          style={{ paddingLeft: '48px' }}
          value={formData.username}
          onChange={(e) =>
            setFormData({
              ...formData,
              username: e.target.value,
            })
          }
        />
      </div>

      <p className="text-red-500 text-sm">
        {errors.username}
      </p>

      {/* Email */}
      <div className="relative">
        <FaEnvelope
          className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
          size={18}
        />

        <input
          type="email"
          placeholder="Email"
          className={inputStyle}
          style={{ paddingLeft: '48px' }}
          value={formData.email}
          onChange={(e) =>
            setFormData({
              ...formData,
              email: e.target.value,
            })
          }
        />
      </div>

      <p className="text-red-500 text-sm">
        {errors.email}
      </p>

      {/* Mobile */}
      <div className="relative">
        <FaPhone
          className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
          size={18}
        />

        <input
          type="text"
          placeholder="Mobile"
          className={inputStyle}
          style={{ paddingLeft: '48px' }}
          value={formData.mobile}
          onChange={(e) =>
            setFormData({
              ...formData,
              mobile: e.target.value,
            })
          }
        />
      </div>

      <p className="text-red-500 text-sm">
        {errors.mobile}
      </p>

      {/* Checkbox */}
      <label className="flex items-center gap-3 text-gray-300 text-sm mt-2">
        <input
          type="checkbox"
          checked={formData.agreed}
          onChange={(e) =>
            setFormData({
              ...formData,
              agreed: e.target.checked,
            })
          }
        />

        Share my registration data
      </label>

      <p className="text-red-500 text-sm">
        {errors.agreed}
      </p>

      {/* Button */}
      <button
        type="submit"
        className="
          w-full
          h-14
          rounded-full
          bg-linear-to-r
          from-purple-500
          to-violet-400
          hover:from-purple-600
          hover:to-violet-500
          text-white
          text-lg
          font-semibold
          transition-all
          duration-300
          mt-3
        "
      >
        SIGN UP
      </button>
      <p className="text-gray-500 text-xs leading-5 mt-4">
  By clicking on Sign Up, you agree to Superapp{" "}
  <span className="text-purple-400">
    Terms and Conditions
  </span>{" "}
  of Use.
</p>

<p className="text-gray-500 text-xs leading-5 mt-2">
  To learn more about how Superapp collects, uses and protects your personal
  data please read Superapp{" "}
  <span className="text-purple-400">
    Privacy Policy
  </span>.
</p>
    </form>
  );
}

export default RegistrationForm;