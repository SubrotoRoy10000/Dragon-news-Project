import React from "react";
import { FaEye, FaStar, FaShareAlt, FaRegBookmark } from "react-icons/fa";

const Newscard = ({ news }) => {

  const {
    title,
    image_url,
    details,
    total_view,
    author
  } = news;

  return (

    <div className="card bg-base-100 shadow-md">

      {/* Top Section */}
      <div className="flex justify-between items-center p-4 bg-base-200">

        <div className="flex items-center gap-3">
          <img
            src={author.img}
            className="w-10 h-10 rounded-full"
          />

          <div>
            <h3 className="font-semibold">{author.name}</h3>
            <p className="text-sm text-gray-500">
              {new Date(author.published_date).toDateString()}
            </p>
          </div>
        </div>

        <div className="flex gap-3 text-gray-500">
          <FaRegBookmark></FaRegBookmark>
          <FaShareAlt></FaShareAlt>
        </div>

      </div>

      {/* Title */}
      <div className="p-4">
        <h2 className="text-xl font-bold">
          {title}
        </h2>
      </div>

      {/* Image */}
      <figure className="px-4">
        <img
          src={image_url}
          className="rounded-lg"
        />
      </figure>

      {/* Details */}
      <div className="p-4">

        <p className="text-gray-600">
          {details.slice(0, 200)}...
        </p>

        <button className="text-orange-500 font-semibold mt-2">
          Read More
        </button>

      </div>

      {/* Bottom Section */}
      <div className="flex justify-between items-center p-4 border-t">

        <div className="flex items-center gap-2 text-orange-400">
          <FaStar></FaStar>
          <FaStar></FaStar>
          <FaStar></FaStar>
          <FaStar></FaStar>
          <FaStar></FaStar>
        </div>

        <div className="flex items-center gap-2 text-gray-500">
          <FaEye></FaEye>
          <span>{total_view}</span>
        </div>

      </div>

    </div>
  );
};

export default Newscard;