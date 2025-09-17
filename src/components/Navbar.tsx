import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="flex justify-between bg-gray-200 p-3">
      <h2 className="text-purple-500 text-lg font-bold sm:text-pink-600">My Dashboard</h2>
      <ul className="flex justify-around w-50">
        <li className="text-violet-400 font-bold">
          <NavLink to="/text">typography</NavLink>
        </li>
        <li className="text-red-400 font-bold">
          <NavLink to="/grid">grid</NavLink>
        </li>
      </ul>
    </div>
  );
};
export default Navbar;
