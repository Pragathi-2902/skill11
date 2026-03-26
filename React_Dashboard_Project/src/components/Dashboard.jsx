
import { useState } from "react";
import LocalUserList from "./LocalUserList";
import UserList from "./UserList";
import FakePostList from "./FakePostList";

export default function Dashboard() {
  const [view, setView] = useState("");

  return (
    <div className="container">
      <h2>Dashboard</h2>
      <button onClick={() => setView("local")}>Local Users</button>
      <button onClick={() => setView("api")}>Users API</button>
      <button onClick={() => setView("fake")}>Fake API Posts</button>

      {view === "local" && <LocalUserList />}
      {view === "api" && <UserList />}
      {view === "fake" && <FakePostList />}
    </div>
  );
}
