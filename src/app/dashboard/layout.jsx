import Link from "next/link";
import React from "react";

const DashboardLayout = ({ children }) => {
  return (
    <div className="grid grid-cols-12 gap-5 min-h-screen">
      {/* Sidebar */}
      <aside className="col-span-3 border-r-2 p-4">
        <h2>Navigation</h2>
        <div className="flex flex-col gap-5">
          <Link
            className="py-2 px-4 bg-gray-700 rounded hover:bg-gray-300"
            href={"/dashboard/add-story"}
          >
            Add Story
          </Link>
          <Link
            className="py-2 px-4 bg-gray-700 rounded hover:bg-gray-300"
            href={"/dashboard/my-profile"}
          >
            My Profile
          </Link>
          <Link
            className="py-2 px-4 bg-gray-700 rounded hover:bg-gray-300"
            href={"/settings"}
          >
            Settings
          </Link>
        </div>
      </aside>

      <main className="col-span-9 p-4">{children}</main>
    </div>
  );
};

export default DashboardLayout;
