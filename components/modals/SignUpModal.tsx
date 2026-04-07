"use client";
import React, { useState } from "react";
import { Modal } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import {
  closeLogInModal,
  closeSignUpModal,
  openLogInModal,
  openSignUpModal,
} from "@/redux/slices/modalSlice";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes, faUser } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { auth, provider } from "@/firebase";
import { signInUser } from "@/redux/slices/userSlice";

export default function SignUpModal() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const isOpen = useSelector(
    (state: RootState) => state.modals.signUpModalOpen,
  );
  const dispatch: AppDispatch = useDispatch();

  async function handleSignUp() {
    if (!email || !password) return;
    const userCredentials = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );

    dispatch(
      signInUser({
        email: userCredentials.user.email,
        uid: userCredentials.user.uid,
      }),
    );
  }

  async function handleGoogleLogin() {
    await signInWithPopup(auth, provider);
  }

  async function handleGuestLogIn() {
    await signInWithEmailAndPassword(
      auth,
      "guest12345000@gmail.com",
      "12345678",
    );
  }
  return (
    <>
      <Modal
        open={isOpen}
        onClose={() => dispatch(closeSignUpModal())}
        className="flex justify-center items-center"
      >
        <div className="w-full h-full bg-white sm:w-100 sm:h-160 sm:rounded-xl outline-none p-3 relative">
          <FontAwesomeIcon
            icon={faTimes}
            className="absolute right-3 top-3 text-lg cursor-pointer"
            onClick={() => dispatch(closeSignUpModal())}
          />
          <div className="p-4 flex flex-col items-center space-y-2">
            <h2 className="text-[32px] font-extrabold mb-5">Sign Up</h2>
            <div className="flex flex-col space-y-3 w-full">
              <button className="border-3 border-gray-200 rounded-xl py-3 px-5  flex w-full space-x-2 items-center">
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
              <button className="border-3 border-gray-200 rounded-xl py-3 px-5  flex w-full space-x-2 items-center">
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
            <form className="flex flex-col space-y-3 w-full">
              <span className="text-sm text-gray-500">Email Address</span>
              <input
                type="email"
                placeholder="your@email.com"
                required
                className="outline-none border border-gray-200 rounded-xl py-3 px-3 text-sm"
                onChange={(event) => setEmail(event.target.value)}
                value={email}
              />
              <span className="text-sm text-gray-500">Password</span>
              <input
                type="password"
                placeholder="Your password"
                required
                className="outline-none border border-gray-200 rounded-xl py-3 px-3 text-sm"
                onChange={(event) => setPassword(event.target.value)}
                value={password}
              />
              <button
                className="bg-[#320580] text-white p-3 rounded-full text-[16px] font-semibold mt-3"
                onClick={() => handleSignUp()}
              >
                Sign Up
              </button>
              <span className="text-[12px] self-center mt-2">
                Already have account?{" "}
                <span
                  className="text-[#4f46e5] underline cursor-pointer"
                  onClick={() => {
                    dispatch(openLogInModal());
                    dispatch(closeSignUpModal());
                  }}
                >
                  Log In
                </span>
              </span>
            </form>
          </div>
        </div>
      </Modal>
    </>
  );
}
