import { useState } from "react";
import Popup from "./components/Popup";

const App = () => {
  const [isOpen, setisOpen] = useState(false);

  const handleClick = () => {
    setisOpen((prev) => !prev);
  };
  return (
    <div className="maindiv">
      {isOpen && <Popup />}
      <button onClick={handleClick} className="btn">
        {isOpen ? "Hide Fetch" : "Show fetch"}
      </button>
    </div>
  );
};

export default App;
