import { useState } from "react";
import Header from "./components/Header.jsx";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <>
      <Header
        name={"Richelle Ann Roxas"}
        course={"BACHELOR OF SCIENCE INFORMATION TECHNOLOGY"}
      />

      <div className="flex flex-col justify-center items-start gap-4 p-4">

        {/* Name */}
        <div className="flex flex-col">
          <label className="mb-1 font-semibold">Name</label>
          <input
            placeholder="Enter your Name"
            value={name} // binds input to state
            onChange={(e) => setName(e.target.value)}
            className="border-2 bg-pink-200 p-2 w-64 rounded"
          />
        </div>

        {/* Email */}
        <div className="flex flex-col">
          <label className="mb-1 font-semibold">Email</label>
          <input
            placeholder="Enter your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border-2 bg-pink-200 p-2 w-64 rounded"
          />
        </div>

        {/* Password */}
        <div className="flex flex-col">
          <label className="mb-1 font-semibold">Password</label>
          <input
            type="password"
            placeholder="Enter your Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border-2 bg-pink-200 p-2 w-64 rounded"
          />
        </div>

        {/* Save Button */}
        <button
          type="submit"
          className="w-40 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition duration-200 shadow-md"
        >
          Save
        </button>

      </div>
    </>
  );
}

export default App;
