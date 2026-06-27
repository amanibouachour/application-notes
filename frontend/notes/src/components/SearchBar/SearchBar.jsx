import React from "react";
import { IoMdSearch } from "react-icons/io";

const SearchBar = ({ value, onChange, handleSearch }) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "5px",
      }}
      className="search-bar"
    >
      <input
        type="text"
        placeholder="Search Notes"
        value={value}
        onChange={onChange}
        style={{
          padding: "5px 10px",
          fontSize: "14px",
          borderRadius: "4px",
          border: "1px solid #ccc",
          flexGrow: 1,
        }}
      />
      {value && (
        <button
          onClick={() => onChange({ target: { value: "" } })}
          style={{
            backgroundColor: "black",
            border: "none",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "16px",
            color: "red",
            padding: "0 8px",
            borderRadius: "4px",
          }}
          aria-label="Clear search"
        >
          X
        </button>
      )}
      <button
        onClick={handleSearch}
        style={{
          backgroundColor: "transparent",
          border: "none",
          cursor: "pointer",
          padding: "0 6px",
          display: "flex",
          alignItems: "center",
        }}
        aria-label="Search"
      >
        <IoMdSearch size={18} color="gray" />
      </button>
    </div>
  );
};

export default SearchBar;
