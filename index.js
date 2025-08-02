import { useState } from "react";
import { useRouter } from "next/router";

export default function Home() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim() !== "") {
      router.push(`/results?query=${encodeURIComponent(query)}`);
    }
  };

  return (
    <div className="home-container">
      <h1 className="title">Cloutline</h1>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Enter your topic..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="search-bar"
        />
        <button type="submit" className="btn">Generate Hook</button>
      </form>
    </div>
  );
}