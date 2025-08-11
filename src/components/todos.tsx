"use client";
import { deleteTodo } from "@/slices/todoSlice";
import { Trash2 } from "lucide-react";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";

const Todos = () => {
  const dispatch = useDispatch<AppDispatch>();
  const todos = useSelector((state: RootState) => state.todo.todos); 

  const tableColumns = [
    {id: 1,label: "S.No"},
    {id: 2,label: "Tasks"},
    {id: 3,label: "Action"}
  ]
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-sm">
        <thead className="bg-gray-100 border-b">
          <tr>
            {tableColumns.map((column) => (
                <th key={column.id} className="px-4 py-2 w-[170px] text-left">{column.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {todos.length === 0 ? (
            <tr>
              <td colSpan={3} className="text-center py-4 text-gray-500">
                No todos yet
              </td>
            </tr>
          ) : (
            todos.map((todo, index) => (
              <tr key={todo.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="px-4 py-2">{index + 1}</td>
                <td className="px-4 py-2">{todo.text}</td>
                <td className="px-4 py-2">
                  <Trash2
                    className="cursor-pointer text-red-500 hover:text-red-700"
                    onClick={() => dispatch(deleteTodo(todo.id))}
                  />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Todos;
