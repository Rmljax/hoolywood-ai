"use client";
import { openLogInModal } from "@/redux/slices/modalSlice";
import { faPlay } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { useDispatch } from "react-redux";

export default function HeaderLink() {
  const dispatch = useDispatch();
  return (
    <a className="header__button" onClick={() => dispatch(openLogInModal())}>
      <div className="header__button__iconWrapper">
        <FontAwesomeIcon className="header__button__icon" icon={faPlay} />
      </div>
      <span className="header__button__text">See how it works &nbsp;</span>
    </a>
  );
}
