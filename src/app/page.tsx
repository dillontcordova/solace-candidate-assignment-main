"use client";

import React, { useEffect, useState } from "react";
import { Advocate } from "./types";

export default function Home() {
  const [advocates, setAdvocates] = useState<Advocate[]>([]);
  const [filteredAdvocates, setFilteredAdvocates] = useState<Advocate[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");

  useEffect(() => {
    console.log("fetching advocates...");
    fetch("/api/advocates").then((response) => {
      response.json().then((jsonResponse) => {
        setAdvocates(jsonResponse.data);
        setFilteredAdvocates(jsonResponse.data);
      });
    });
  }, []);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value?.trim()?.toLowerCase())

    const searchTermElem = document.getElementById("search-term");
    if (searchTermElem) searchTermElem.textContent = searchTerm;

    const filtered = advocates.filter((advocate) => {
      const fields = [
        advocate.city,
        advocate.degree,
        advocate.lastName,
        advocate.firstName,
        ...(advocate.specialties || []),
        advocate.yearsOfExperience?.toString(),
      ];
      return fields.join(' ').toLowerCase().includes(searchTerm)
   });

    setFilteredAdvocates(filtered);
  };

  const onClick = () => {
    console.log(advocates);
    setFilteredAdvocates(advocates);
    setSearchTerm("");
  };

  return (
  <main className="p-5">
    <h1 className="text-2xl font-semibold text-gray-800 mb-4">
      Solace Advocates
    </h1>

    <div className="mb-5">
      <label className="block text-sm font-medium text-gray-700">
        Search
      </label>
      <p className="text-sm text-gray-600">
        Searching for:{" "}
        <span id="search-term" className="font-medium text-blue-600" />
      </p>

      <div className="mt-2 flex items-center space-x-2">
        <input
          value={searchTerm}
          onChange={onChange}
          placeholder="Type to search..."
          className="flex-1 rounded border border-gray-300 px-2 py-1 text-sm focus:outline-none focus:ring focus:ring-blue-200"
        />
        <button
          onClick={onClick}
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700"
        >
          Reset
        </button>
      </div>
    </div>

    <div className="overflow-x-auto border rounded">
      <table className="min-w-full bg-white text-left text-sm">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="px-3 py-2">First Name</th>
            <th className="px-3 py-2">Last Name</th>
            <th className="px-3 py-2">City</th>
            <th className="px-3 py-2">Degree</th>
            <th className="px-3 py-2">Specialties</th>
            <th className="px-3 py-2">Years</th>
            <th className="px-3 py-2">Phone</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {filteredAdvocates.map((advocate) => (
            <tr
              key={advocate.phoneNumber}
              className="hover:bg-gray-50"
            >
              <td className="px-3 py-2">{advocate.firstName}</td>
              <td className="px-3 py-2">{advocate.lastName}</td>
              <td className="px-3 py-2">{advocate.city}</td>
              <td className="px-3 py-2">{advocate.degree}</td>
              <td className="px-3 py-2 space-x-1">
                {advocate.specialties.map((s, i) => (
                  <span
                    key={i}
                    className="inline-block rounded bg-blue-100 px-2 py-0.5 text-xs text-blue-700"
                  >
                    {s}
                  </span>
                ))}
              </td>
              <td className="px-3 py-2">{advocate.yearsOfExperience}</td>
              <td className="px-3 py-2">{advocate.phoneNumber}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </main>
);

}
