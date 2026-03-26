
import { useEffect, useState } from "react";
import axios from "axios";

export default function FakePostList() {
  const [posts, setPosts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [userId, setUserId] = useState("");

  const fetchPosts = () => {
    axios.get("https://dummyjson.com/posts")
      .then(res => {
        setPosts(res.data.posts);
        setFiltered(res.data.posts);
      });
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleFilter = (e) => {
    const val = e.target.value;
    setUserId(val);

    if (val === "") {
      setFiltered(posts);
    } else {
      setFiltered(posts.filter(p => p.userId == val));
    }
  };

  return (
    <div>
      <h3>Fake API Posts</h3>

      <button onClick={fetchPosts}>Refresh</button>

      <select onChange={handleFilter} value={userId}>
        <option value="">All Users</option>
        {[...new Set(posts.map(p => p.userId))].map(id => (
          <option key={id} value={id}>{id}</option>
        ))}
      </select>

      {filtered.map(p => (
        <div key={p.id}>
          <h4>{p.title}</h4>
          <p>{p.body}</p>
        </div>
      ))}
    </div>
  );
}
