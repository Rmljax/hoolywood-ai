"use client";
import { openSignUpModal } from "@/redux/slices/modalSlice";
import { useDispatch } from "react-redux";

export default function FooterLink() {
  const dispatch = useDispatch();
  return (
    <span
      className="cta__button__text"
      onClick={() => dispatch(openSignUpModal())}
    >
      Join HollywoodAI
    </span>
  );
}
