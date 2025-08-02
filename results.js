import { useEffect, useState } from "react";
import { useRouter } from "next/router";

export default function Results() {
  const router = useRouter();
  const { query } = router.query;
  const [hook, setHook] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (query) {
      fetch(`/api/generate?query=${encodeURIComponent(query)}`)
        .then(res => res.json())
        .then(data => {
          setHook(data.hook);
          setLoading(false);
        });
    }
  }, [query]);

  return (
    <div className="results-container">
      <h1>Results for: {query}</h1>
      {loading ? <p>Generating...</p> : <p className="hook">{hook}</p>}
    </div>
  );
}