import { Outlet } from "react-router-dom";
import { useState } from "react";

import UserSidebar from "./UserSidebar";
import Navbar from "./Navbar";

const UserLayout = () => {
  const [searchValue, setSearchValue] = useState("");

  return (
    <div className="flex min-h-screen bg-gray-50">
      <UserSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar searchValue={searchValue} onSearchChange={setSearchValue} />

        <main id="main-content" className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default UserLayout;
