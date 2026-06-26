import { useNavigate } from "react-router-dom";
import RegistrationForm from "../components/RegistrationForm";


function Register() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex">

      {/* Left Side - Image */}
      <div className="hidden md:block w-1/2 relative">
        <img
          src="https://images.unsplash.com/photo-1501386761578-eac5c94b800a"
          alt="register"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60"></div>

        <div className="absolute bottom-10 left-10 max-w-sm">
          <h1 className="text-white text-4xl font-bold leading-tight">
            Discover new
            things on
            Superapp
          </h1>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full md:w-1/2 bg-[#0F0F0F] flex items-center justify-center px-12">
        <div className="w-full max-w-md px-10 py-16 ml-16">

          <h1 className="text-purple-500 text-5xl font-bold text-center">
            Super App
          </h1>

          <p className="text-gray-400 text-center mt-4 mb-12">
            Create your new account
          </p>

          <RegistrationForm navigate={navigate} />
        </div>
      </div>
    </div>
  );
}

export default Register;