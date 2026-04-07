import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

export default function MainFeed() {
  return (
    <div className="grow">
      <div className="border-b border-gray-100 p-5">
        <div className="flex space-x-1 items-center bg-gray-100 rounded-full p-3 w-100">
          <FontAwesomeIcon icon={faMagnifyingGlass} className="w-4 h-4" />
          <input
            type="text"
            placeholder="Search for movies..."
            className="text-sm outline-none w-full px-2"
          />
        </div>
      </div>
      <div className="p-5 border-b border-gray-100">
        <h1 className="font-bold text-4xl">AI Movie Summarizer</h1>
        <p className="text-sm text-gray-500">
          Enjoy high-quality summaries of your favorite movies instantly without
          breaking a sweat.
        </p>
      </div>
      <div className="p-5">
        <h2 className="font-bold mt-3 text-xl">Selected just for you</h2>
        <p className="text-sm text-gray-500">We think you'll like these.</p>
        <div>
          
        </div>
      </div>
    </div>
  );
}
