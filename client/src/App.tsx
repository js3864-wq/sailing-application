import { useEffect, useState } from "react";

export function App() {
  const [serverStatus, setServerStatus] = useState("checking…");

  useEffect(() => {
    fetch("/api/health")
      .then((res) => res.json())
      .then((data: { status: string }) => setServerStatus(data.status))
      .catch(() => setServerStatus("unreachable"));
  }, []);

  return (
    <main>
      <h1>SailMPLS</h1>
      <p>A guide to sailing in the Minneapolis area.</p>
      <p>Server status: {serverStatus}</p>
    </main>
  );
}
