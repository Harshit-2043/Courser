import { useState } from "react";
import { toast } from "react-hot-toast";
import { BsPersonCircle } from "react-icons/bs";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../Layout/Layout";
import { createAccount } from "../Redux/Slices/AuthSlice";
import InputBox from "../Components/InputBox/InputBox";
import signupImg from "../assets/images/login-cube.png"; 
import evergreenTreeImg from "../assets/images/Evergreen-tree.png"; 

export default function Signup() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [previewImage, setPreviewImage] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [signupData, setSignupData] = useState({
    fullName: "",
    email: "",
    password: "",
    avatar: "",
  });

  function handleUserInput(e) {
    const { name, value } = e.target;
    setSignupData({
      ...signupData,
      [name]: value,
    });
  }

  function getImage(event) {
    event.preventDefault();
    
    const uploadedImage = event.target.files[0];

    if (uploadedImage) {
      setSignupData({
        ...signupData,
        avatar: uploadedImage,
      });
      const fileReader = new FileReader();
      fileReader.readAsDataURL(uploadedImage);
      fileReader.addEventListener("load", function () {
        setPreviewImage(this.result);
      });
    }
  }

  async function createNewAccount(event) {
    event.preventDefault();
    if (!signupData.email || !signupData.password || !signupData.fullName) {
      toast.error("Please fill all the details");
      return;
    }

    
    if (signupData.fullName.length < 3) {
      toast.error("Name should be atleast of 3 characters");
      return;
    }
    
    if (!signupData.email.match(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/g)) {
      toast.error("Invalid email id");
      return;
    }

    const formData = new FormData();
    formData.append("fullName", signupData.fullName);
    formData.append("email", signupData.email);
    formData.append("password", signupData.password);
    formData.append("avatar", signupData.avatar);

    
    const response = await dispatch(createAccount(formData));
    if (response?.payload?.success) {
      setSignupData({
        fullName: "",
        email: "",
        password: "",
        avatar: "",
      });
      setPreviewImage("");

      navigate("/");
    }
  }

  return (
    <Layout>
      <section className="flex flex-col md:flex-row items-center justify-center min-h-[100vh] bg-gradient-to-tr from-gray-100 via-gray-200 to-gray-300 px-2">
        {/* Left: Signup Form */}
        <div className="md:w-1/2 w-full flex flex-col justify-center items-center">
          <form
            onSubmit={createNewAccount}
            autoComplete="off"
            noValidate
            className="flex flex-col gap-6 bg-white/70 dark:bg-base-100/80 backdrop-blur-lg border-2 border-blue-200 shadow-2xl rounded-2xl md:p-10 p-6 w-full max-w-md transition-all duration-300"
            style={{
              boxShadow: "0 8px 32px 0 rgba(58, 58, 158, 0.15)",
              background: "rgba(255,255,255,0.65)",
              borderRadius: "1.5rem",
              border: "2px solid #60a5fa",
              backdropFilter: "blur(10px)",
            }}
          >
            <h1 className="text-center dark:text-purple-500 text-4xl font-bold font-inter drop-shadow-lg mb-2">
              Registration Page
            </h1>
            {/* name */}
            <InputBox
              label={"Name"}
              name={"fullName"}
              type={"text"}
              placeholder={"Enter your name..."}
              onChange={handleUserInput}
              value={signupData.fullName}
              className="border-2 border-blue-400 rounded-xl text-center px-4 py-3 focus:border-blue-600 shadow-md bg-white/80 dark:bg-base-200/80 transition-all"
              labelClassName="block text-center font-semibold mb-1"
            />
            {/* email */}
            <InputBox
              label={"Email"}
              name={"email"}
              type={"email"}
              placeholder={"Enter your email..."}
              onChange={handleUserInput}
              value={signupData.email}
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
              value={signupData.password}
              className="border-2 border-blue-400 rounded-xl text-center px-4 py-3 focus:border-blue-600 shadow-md bg-white/80 dark:bg-base-200/80 transition-all"
              labelClassName="block text-center font-semibold mb-1"
            />
            {/* avatar */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="image_uploads"
                className="block text-center font-semibold mb-1 font-[500] text-xl text-blue-600 dark:text-white font-lato"
              >
                Avatar{" "}
                <span className="text-red-600 font-inter text-lg">
                  {"("}Optional{")"}
                </span>
              </label>
              <div className="flex gap-7 border-2 border-blue-400 rounded-xl px-3 py-3 items-center justify-center bg-white/80 dark:bg-base-200/80 shadow-md">
                {previewImage ? (
                  <img className="w-10 h-10 rounded-full" src={previewImage} />
                ) : (
                  <BsPersonCircle className="w-10 h-10 rounded-full" />
                )}
                <input
                  onChange={getImage}
                  className="text-sm"
                  type="file"
                  name="image_uploads"
                  id="image_uploads"
                  accept=".jpg, .jpeg, .png, image/*"
                />
              </div>
            </div>
            {/* submit btn */}
            <button
              type="submit"
              disabled={isLoading}
              className="mt-2 bg-gradient-to-r from-blue-500 via-purple-400 to-blue-400 text-white dark:text-base-200 hover:scale-105 transition-all ease-in-out duration-300 rounded-xl py-2 font-nunito-sans font-[500] text-lg cursor-pointer shadow-lg"
            >
              {isLoading ? "Creating account" : "Create account"}
            </button>
            {/* link */}
            <p className="text-center font-inter text-gray-500 dark:text-slate-300">
              Already have an account ?{" "}
              <Link
                to="/login"
                className="link text-blue-600 font-lato cursor-pointer underline"
              >
                Login
              </Link>
            </p>
          </form>
        </div>
        {/* Right: Image */}
        <div className="md:w-1/2 w-full flex justify-center items-stretch h-full">
          <div className="w-full h-full flex flex-col items-center justify-center gap-6">
            <img
              src={signupImg}
              alt="Signup Illustration"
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
