import { useState } from "react";
import { toast } from "react-hot-toast";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../Layout/Layout";
import { login } from "../Redux/Slices/AuthSlice";
import InputBox from "../Components/InputBox/InputBox";
import loginImg from "../assets/images/login-cube.png"; // Add a suitable image to your assets
import evergreenTreeImg from "../assets/images/Evergreen-tree.png"; // Add this import

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  function handleUserInput(e) {
    const { name, value } = e.target;
    setLoginData({
      ...loginData,
      [name]: value,
    });
  }

  async function onLogin(event) {
    event.preventDefault();
    if (!loginData.email || !loginData.password) {
      toast.error("Please fill all the details");
      return;
    }

    setIsLoading(true);
    const Data = { email: loginData.email, password: loginData.password };

    // dispatch create account action
    const response = await dispatch(login(Data));
    if (response?.payload?.success) {
      setLoginData({
        email: "",
        password: "",
      });
      navigate("/");
    }
    setIsLoading(false);
  }

  return (
    <Layout>
      <section className="flex flex-col md:flex-row items-stretch justify-center min-h-[100vh] bg-gradient-to-tr from-gray-100 via-gray-200 to-gray-300 px-2">
        {/* Left: Login Form */}
        <div className="md:w-1/2 w-full flex flex-col justify-center items-center h-full">
          <form
            onSubmit={onLogin}
            autoComplete="off"
            noValidate
            className="flex flex-col gap-6 bg-white/70 dark:bg-base-100/80 backdrop-blur-lg border-2 border-blue-200 shadow-2xl rounded-2xl md:p-10 p-6 w-full max-w-md h-full transition-all duration-300"
            style={{
              boxShadow: "0 8px 32px 0 rgba(58, 58, 158, 0.15)",
              background: "rgba(255,255,255,0.65)",
              borderRadius: "1.5rem",
              border: "2px solid #60a5fa",
              backdropFilter: "blur(10px)",
            }}
          >
            <h1 className="text-left text-3xl md:text-4xl font-bold text-gray-900 mb-2 font-inter drop-shadow-lg">
              Welcome to Courser
            </h1>
            {/* email */}
            <InputBox
              label={"Email"}
              name={"email"}
              type={"email"}
              placeholder={"Enter your email..."}
              onChange={handleUserInput}
              value={loginData.email}
              className="border-2 border-blue-400 rounded-xl text-center px-4 py-3 focus:border-blue-600 shadow-md bg-white/80 dark:bg-base-200/80 transition-all"
              labelClassName="block text-center font-semibold mb-1"
            />
            {/* password */}
            <InputBox
              label={"Password"}
              name={"password"}
              type={"password"}
              placeholder={"Enter your password..."}
              onChange={handleUserInput}
              value={loginData.password}
              className="border-2 border-blue-400 rounded-xl text-center px-4 py-3 focus:border-blue-600 shadow-md bg-white/80 dark:bg-base-200/80 transition-all"
              labelClassName="block text-center font-semibold mb-1"
            />

            {/* submit btn */}
            <button
              type="submit"
              className="bg-gradient-to-r from-blue-500 via-purple-400 to-blue-400 text-white dark:text-base-200 hover:scale-105 transition-all ease-in-out duration-300 rounded-xl py-2 font-nunito-sans font-[500] text-lg cursor-pointer shadow-lg"
              disabled={isLoading}
            >
              {isLoading ? "Logging..." : "Login in"}
            </button>

            {/* link */}
            <p className="text-center font-inter text-gray-500">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-blue-600 font-semibold underline"
              >
                Sign Up!
              </Link>
            </p>

            <hr className="my-2" />
            <div className="flex items-start gap-2 text-gray-700 text-sm">
              <span className="font-bold">Can you change your plan?</span>
              <span>
                Whenever you want. Courser will also change with you according to
                your ambitions.
              </span>
            </div>
            <Link
              to="/contact"
              className="text-blue-600 underline text-sm mt-1"
            >
              Contact Us
            </Link>
          </form>
        </div>
        {/* Right: Image */}
        <div className="md:w-1/2 w-full flex justify-center items-stretch h-full">
          <div className="w-full h-full flex flex-col items-center justify-center gap-6">
            <img
              src={loginImg}
              alt="Login Illustration"
              className="w-full object-cover rounded-2xl shadow-xl mt-8"
              style={{ maxHeight: "320px", minWidth: "100%" }}
            />
            <img
              src={evergreenTreeImg}
              alt="Evergreen Tree"
              className="w-full flex-1 object-cover rounded-2xl shadow-xl"
              style={{ minHeight: 0, minWidth: "100%" }}
            />
          </div>
        </div>
      </section>
    </Layout>
  );
}
