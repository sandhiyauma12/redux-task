"use client";

import { addTodo } from "@/slices/todoSlice";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "@/store/store";

const AddTodo = () => {
  const [input, setInput] = useState("");
  const dispatch = useDispatch<AppDispatch>();

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedInput = input.trim();

    if (trimmedInput) {
      dispatch(addTodo(trimmedInput));
      setInput("");
    } else {
      alert("Input field cannot be empty");
    }
  };

  return (
    <div className="flex justify-center items-center py-6 px-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-6 ">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Add a Todo
        </h1>

        <form onSubmit={handleAddTodo} className="space-y-4">
          <input
            id="input"
            onChange={(e) => setInput(e.target.value)}
            value={input}
            type="text"
            className="w-full rounded-md border border-gray-300 h-12 text-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Type your task..."
          />
          <button
            type="submit"
            className="w-full bg-blue-500 h-12 rounded-md hover:bg-blue-600 text-white font-semibold transition-colors cursor-pointer"
          >
            Add Todo
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddTodo;
