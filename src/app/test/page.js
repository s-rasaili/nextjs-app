// "use client";

// import { useState } from "react";

// export default function Counter() {
//   const [count, setCount] = useState(0);

//   return (
//     <>
//       <h1>Count: {count}</h1>
//       <button onClick={() => setCount(count + 1)}>+ Increament</button>
//       <button onClick={() => setCount(count - 1)}>- Decreament</button>
//     </>
//   );
// }


export default function ServerTest() {
  console.log("Server running...");
  return <h1>Server Component</h1>;
}
