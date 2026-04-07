"use client";
import { auth } from "@/firebase";
import { closeForgotModal, openForgotModal } from "@/redux/slices/modalSlice";
import { AppDispatch, RootState } from "@/redux/store";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Modal } from "@mui/material";
import { sendPasswordResetEmail } from "firebase/auth";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function ForgotModal() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const isOpen = useSelector(
    (state: RootState) => state.modals.forgotModalOpen,
  );
  const dispatch: AppDispatch = useDispatch();

  function handleReset() {
    sendPasswordResetEmail(auth, email)
      .then(() => {
        alert("A Password Reset Link has been sent to " + email);
        dispatch(closeForgotModal());
      })
      .catch((error) => {
        setError(error.message);
        dispatch(openForgotModal());
      });
  }
  return (
    <>
      <Modal
        open={isOpen}
        onClose={() => dispatch(closeForgotModal())}
        className="flex justify-center items-center"
      >
        <div className="w-full h-full bg-white sm:w-100 sm:h-160 sm:rounded-xl outline-none p-3 relative">
          <FontAwesomeIcon
            icon={faTimes}
            className="absolute right-3 top-3 text-lg cursor-pointer mt-1"
            onClick={() => dispatch(closeForgotModal())}
          />
          <div className="p-4 flex flex-col items-center space-y-2">
            <h2 className="text-[32px] font-extrabold mb-4 mt-6">
              Forgot Password
            </h2>
            <span className="text-sm text-red-400 self-start">{error}</span>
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

              <button
                className="bg-[#320580] text-white p-3 rounded-full text-[16px] font-semibold mt-3"
                onClick={() => handleReset()}
              >
                Send Instructions
              </button>
            </form>
          </div>
        </div>
      </Modal>
    </>
  );
}
