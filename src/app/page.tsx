"use client";

import React, { useEffect, useState } from "react";
import { Advocate, SortKey, SortOrder } from "./types";

export default function Home() {
  const [advocates, setAdvocates] = useState<Advocate[]>([]);
  const [filteredAdvocates, setFilteredAdvocates] = useState<Advocate[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [sortKey, setSortKey] = useState<SortKey>(null);
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");

  useEffect(() => {
    console.log("fetching advocates...");
    fetch("/api/advocates").then((response) => {
      response.json()
      .then((jsonResponse) => {
        setAdvocates(jsonResponse.data);
        setFilteredAdvocates(jsonResponse.data);
      })
      .catch((err) => {
        console.error("Error fetching advocates:", err);
      });
    });
  }, []);

  useEffect(() => {
    let filtered = advocates;

    if (searchTerm) {
      const words = searchTerm.split(/\s+/).filter(Boolean);

      filtered = advocates.filter((adv) => {
        const fields = [
          adv.city,
          adv.degree,
          adv.lastName,
          adv.firstName,
          ...(adv.specialties || []),
          adv.phoneNumber?.toString(),
          adv.yearsOfExperience?.toString(),
        ]
        .join(" ")
        .toLowerCase();

        return words.every((word) => fields.includes(word));
      });
    }

    if (sortKey) {
      filtered = [...filtered].sort((a, b) => {
        const aVal = a[sortKey];
        const bVal = b[sortKey];

        if (aVal == null) return 1;
        if (bVal == null) return -1;

        const aStr = String(aVal).toLowerCase();
        const bStr = String(bVal).toLowerCase();

        if (aStr < bStr) return sortOrder === "asc" ? -1 : 1;
        if (aStr > bStr) return sortOrder === "asc" ? 1 : -1;
        return 0;
      });
    }

    setFilteredAdvocates(filtered);
  }, [searchTerm, advocates, sortKey, sortOrder]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value.toLowerCase());
  };

  const onResetClick = () => {
    console.log(advocates);
    setFilteredAdvocates(advocates);
    setSearchTerm("");
  };

  const onSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortOrder("asc");
    }
  };

  const renderSortIndicator = (key: SortKey) => {
    if (sortKey !== key) return null;
    return sortOrder === "asc" ? " ▲" : " ▼";
  };

  return (
    <main className="p-5">
      <h1 className="text-2xl font-semibold mb-4">Solace Advocates</h1>

      <div className="mb-5">
        <label className="block text-sm font-medium">Search</label>
        <p className="text-sm text-gray-600">
          Searching for:{" "}
          <span className="font-medium text-blue-600">{searchTerm}</span>
        </p>

        <div className="mt-2 flex items-center gap-2">
          <input
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Type to search..."
            className="flex-1 rounded border px-2 py-1 text-sm focus:outline-none focus:ring focus:ring-blue-200"
          />
          <button
            onClick={onResetClick}
            className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="overflow-x-auto border rounded">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th
                className="px-3 py-2 cursor-pointer"
                onClick={() => onSort("firstName")}
              >
                First Name{renderSortIndicator("firstName")}
              </th>
              <th
                className="px-3 py-2 cursor-pointer"
                onClick={() => onSort("lastName")}
              >
                Last Name{renderSortIndicator("lastName")}
              </th>
              <th
                className="px-3 py-2 cursor-pointer"
                onClick={() => onSort("city")}
              >
                City{renderSortIndicator("city")}
              </th>
              <th
                className="px-3 py-2 cursor-pointer"
                onClick={() => onSort("degree")}
              >
                Degree{renderSortIndicator("degree")}
              </th>
              <th className="px-3 py-2">Specialties</th>
              <th
                className="px-3 py-2 cursor-pointer"
                onClick={() => onSort("yearsOfExperience")}
              >
                Years{renderSortIndicator("yearsOfExperience")}
              </th>
              <th
                className="px-3 py-2 cursor-pointer"
                onClick={() => onSort("phoneNumber")}
              >
                Phone{renderSortIndicator("phoneNumber")}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filteredAdvocates.map((a) => (
              <tr key={a.phoneNumber} className="hover:bg-gray-50">
                <td className="px-3 py-2">{a.firstName}</td>
                <td className="px-3 py-2">{a.lastName}</td>
                <td className="px-3 py-2">{a.city}</td>
                <td className="px-3 py-2">{a.degree}</td>
                <td className="px-3 py-2 space-x-1">
                  {a.specialties?.map((s, i) => (
                    <span
                      key={i}
                      className="inline-block rounded bg-blue-100 px-2 py-0.5 text-xs text-blue-700"
                    >
                      {s}
                    </span>
                  ))}
                </td>
                <td className="px-3 py-2">{a.yearsOfExperience}</td>
                <td className="px-3 py-2">{a.phoneNumber}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
