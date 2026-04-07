import {
  faBookmark,
  faCircleQuestion,
} from "@fortawesome/free-regular-svg-icons";
import {
  faArrowRightFromBracket,
  faArrowTrendUp,
  faGear,
  faMagnifyingGlass,
  IconDefinition,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import React from "react";
import SidebarLogin from "./links/SidebarLogin";

export default function Sidebar() {
  return (
    <div className="p-3  flex-col border-r border-gray-200 h-screen w-60 sticky top-0 hidden md:flex">
      <Image
        src={"/assets/logo-dark.png"}
        alt="logo"
        width={145}
        height={40}
        className="pl-2 mt-2"
      />
      <span className="text-[12px] text-gray-500 font-medium mt-8 ml-2">
        LINKS
      </span>
      <ul>
        <SidebarLink
          text="Dashboard"
          icon={faBookmark}
          link="/dashboard"
          enabled={true}
        />
        <SidebarLink
          text="Favorites"
          icon={faBookmark}
          link="/favorites"
          enabled={true}
        />
        <SidebarLink
          text="Search"
          icon={faMagnifyingGlass}
          link=""
          enabled={false}
        />
        <SidebarLink
          text="Trending"
          icon={faArrowTrendUp}
          link=""
          enabled={false}
        />
      </ul>
      <span className="text-[12px] text-gray-500 font-medium mt-8 ml-2">
        EXTRAS
      </span>
      <ul>
        <SidebarLink
          text="Help & Support"
          icon={faCircleQuestion}
          link=""
          enabled={false}
        />
        <SidebarLink
          text="Setting"
          icon={faGear}
          link="/settings"
          enabled={true}
        />
        <SidebarLogin />
      </ul>
    </div>
  );
}

interface SidebarLinkProps {
  text: string;
  icon: IconDefinition;
  link?: string;
  enabled: boolean;
}

export function SidebarLink({ text, icon, link, enabled }: SidebarLinkProps) {
  return (
    <a
      href={link}
      className={`text-sm text-gray-600 flex space-x-2 p-3 -ml-1 hover:bg-gray-200 hover:text-blue-900 rounded-xl items-center ${enabled ? "cursor-pointer" : "cursor-not-allowed"}`}
    >
      <FontAwesomeIcon icon={icon} className="w-3" />
      <span>{text}</span>
    </a>
  );
}
