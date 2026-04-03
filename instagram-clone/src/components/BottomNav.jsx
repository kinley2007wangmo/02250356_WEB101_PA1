import { FaHome, FaSearch, FaUser } from "react-icons/fa";
import { FaRegSquare } from "react-icons/fa6";

function BottomNav() {
  return (
    <div className="bottom-nav">
      <FaHome />
      <FaSearch />
      <FaRegSquare />
      <FaUser />
    </div>
  );
}

export default BottomNav;