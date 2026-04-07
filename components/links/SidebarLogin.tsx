"use client";
import React from "react";
import { SidebarLink } from "../Sidebar";
import { faArrowRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import { AppDispatch, RootState } from "@/redux/store";
import { useDispatch, useSelector } from "react-redux";
import { signOut } from "firebase/auth";
import { auth } from "@/firebase";
import { signOutUser } from "@/redux/slices/userSlice";
import LoginModal from "../modals/LoginModal";
import { openLogInModal } from "@/redux/slices/modalSlice";

export default function SidebarLogin() {
  const dispatch: AppDispatch = useDispatch();
  const isOpen = useSelector((state: RootState) => state.modals.logInModalOpen);
  const user = useSelector((state: RootState) => state.user);

  async function handleSignOut() {
    signOut(auth);
    console.log("logged");
    dispatch(signOutUser());
  }

  return (
    <div
      onClick={() =>
        user.email ? handleSignOut() : dispatch(openLogInModal())
      }
    >
      {user.email ? (
        <SidebarLink
          text="Log Out"
          icon={faArrowRightFromBracket}
          enabled={true}
        />
      ) : (
        <LoginModal onDashboard={true} />
      )}
    </div>
  );
}
