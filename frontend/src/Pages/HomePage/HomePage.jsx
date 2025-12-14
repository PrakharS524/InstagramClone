import { useEffect } from "react";

function App() {
  useEffect(() => {
    fetch("http://localhost:5000/api/test")
      .then(res => res.json())
      .then(data => console.log("FROM BACKEND:", data))
      .catch(err => console.error("ERROR:", err));
  }, []);

  return <div>Instagram Clone</div>;
}

export default App;
