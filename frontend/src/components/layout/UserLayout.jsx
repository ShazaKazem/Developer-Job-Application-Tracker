import { Outlet } from "react-router-dom";
import { useState } from "react";

import UserSidebar from "./UserSidebar";
import Navbar from "./Navbar";

const UserLayout = () => {
  const [searchValue, setSearchValue] = useState("");

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-light-bg text-light-text transition-colors duration-300 dark:bg-dark-bg dark:text-dark-text md:flex-row">
      {/* Sidebar */}
      <UserSidebar />

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col bg-light-bg transition-colors duration-300 dark:bg-dark-bg">
        <Navbar searchValue={searchValue} onSearchChange={setSearchValue} />

        <main
          id="main-content"
          className="w-full min-w-0 flex-1 bg-light-bg p-3 transition-colors duration-300 dark:bg-dark-bg sm:p-5 lg:p-8"
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default UserLayout;
