"use client";
import React, { useState } from "react";
import { Modal } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import {
  closeLogInModal,
  openForgotModal,
  openLogInModal,
  openSignUpModal,
} from "@/redux/slices/modalSlice";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRightToBracket,
  faTimes,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import SignUpModal from "./SignUpModal";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, provider } from "@/firebase";
import { signInUser } from "@/redux/slices/userSlice";
import ForgotModal from "./ForgotModal";
import { useRouter } from "next/navigation";
import { SidebarLink } from "../Sidebar";

interface LoginModalProps {
  onDashboard?: boolean;
}

export default function LoginModal({ onDashboard }: LoginModalProps) {
  const isOpen = useSelector((state: RootState) => state.modals.logInModalOpen);
  const dispatch: AppDispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  const user = useSelector((state: RootState) => state.user);

  async function handleLogIn() {
    await signInWithEmailAndPassword(auth, email, password)
      .then((user) => {
        dispatch(
          signInUser({
            email: user.user.email,
            uid: user.user.uid,
          }),
        );
        setError("");
        router.push("/dashboard");
      })
      .catch((error) => setError(error.message));
  }

  async function handleGuestLogIn() {
    await signInWithEmailAndPassword(
      auth,
      "guest12345000@gmail.com",
      "12345678",
    ).then((user) =>
      dispatch(
        signInUser({
          email: user.user.email,
          uid: user.user.uid,
        }),
      ),
    );
    setError("");
    router.push("/dashboard");
  }

  async function handleGoogleLogin() {
    await signInWithPopup(auth, provider)
      .then((result) => {
        dispatch(
          signInUser({
            email: result.user.email,
            uid: result.user.uid,
          }),
        );
        setError("");
        router.push("/dashboard");
      })
      .catch((error) => {
        console.log(error);
      });
  }

  return (
    <>
      {onDashboard ? (
        <SidebarLink
          text="Log In"
          icon={faArrowRightToBracket}
          enabled={true}
        />
      ) : (
        <button
          className="nav__button"
          onClick={() => {
            dispatch(openLogInModal());
            setError("");
          }}
        >
          Sign In
        </button>
      )}
      <Modal
        open={isOpen}
        onClose={() => {
          dispatch(closeLogInModal());
          setError("");
        }}
        className="flex justify-center items-center"
      >
        <div className="w-full h-full bg-white sm:w-100 sm:h-160 sm:rounded-xl outline-none p-3 relative">
          <FontAwesomeIcon
            icon={faTimes}
            className="absolute right-3 top-3 text-lg cursor-pointer"
            onClick={() => dispatch(closeLogInModal())}
          />
          <div className="p-4 flex flex-col items-center space-y-2">
            <h2 className="text-[32px] font-extrabold mb-5">Log In</h2>
            <span className="text-sm text-red-400 self-start">{error}</span>
            <div className="flex flex-col space-y-3 w-full">
              <button className="border-3 border-gray-200 rounded-xl py-3 px-5  flex w-full space-x-2 items-center transition-transform ease-in hover:-translate-y-0.5">
                <Image
                  src={"/assets/google-logo.webp"}
                  width={16}
                  height={16}
                  alt="Google Logo"
                  className="w-4 h-4"
                />
                <span className="text-sm" onClick={() => handleGoogleLogin()}>
                  Login with Google
                </span>
              </button>
              <button className="border-3 border-gray-200 rounded-xl py-3 px-5  flex w-full space-x-2 items-center transition-transform ease-in hover:-translate-y-0.5">
                <FontAwesomeIcon icon={faUser} className="text-gray-700" />
                <span className="text-sm" onClick={() => handleGuestLogIn()}>
                  Login as Guest
                </span>
              </button>
            </div>
            <div className="py-4 flex items-center space-x-8 w-full">
              <div className="h-px bg-gray-200  w-full "></div>
              <span className="text-sm text-gray-500">or</span>
              <div className="h-px bg-gray-200  w-full"></div>
            </div>
            <div className="flex flex-col space-y-3 w-full">
              <span className="text-sm text-gray-500">Email Address</span>
              <input
                type="email"
                placeholder="your@email.com"
                className="outline-none border border-gray-200 rounded-xl py-3 px-3 text-sm"
                onChange={(event) => setEmail(event.target.value)}
                value={email}
              />
              <span className="text-sm text-gray-500">Password</span>
              <input
                type="password"
                placeholder="Your password"
                className="outline-none border border-gray-200 rounded-xl py-3 px-3 text-sm"
                onChange={(event) => setPassword(event.target.value)}
                value={password}
              />
              <span
                className="text-[12px] self-end text-blue-700 cursor-pointer"
                onClick={() => {
                  dispatch(openForgotModal());
                  dispatch(closeLogInModal());
                  setError("");
                }}
              >
                Forgot Password?
              </span>
              <button
                className="bg-[#320580] text-white p-3 rounded-full text-[16px] font-semibold mt-2"
                onClick={() => handleLogIn()}
              >
                Log In
              </button>
              <span className="text-[12px] self-center mt-2">
                Don't have an account yet?{" "}
                <span
                  className="text-[#4f46e5] underline cursor-pointer"
                  onClick={() => {
                    dispatch(openSignUpModal());
                    dispatch(closeLogInModal());
                    setError("");
                  }}
                >
                  Sign Up
                </span>
              </span>
            </div>
          </div>
        </div>
      </Modal>

      <SignUpModal />
      <ForgotModal />
    </>
  );
}
