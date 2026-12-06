// // app/products/page.tsx
// export default async function ProductsPage() {
//   const res = await fetch("https://dummyjson.com/products");
//   const data = await res.json();

//   return (
//     <div>
//       <h1 className="text-xl font-bold">Products</h1>
//       <ul>
//         {data.products.slice(0, 5).map((product: any) => (
//           <li key={product.id}>{product.title}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }


// "use client";

// import { useState } from "react";

// export default function Counter() {
//   const [count, setCount] = useState(0);

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-900">
//       <div className="bg-white p-10 rounded-2xl shadow-2xl text-center">

//         <h1 className="text-2xl font-bold text-gray-700 mb-4">
//           My Counter
//         </h1>

//         <h1 className="text-6xl font-bold text-blue-600 mb-8">
//           {count}
//         </h1>

//         <button
//           onClick={() => setCount(count + 1)}
//           className="bg-blue-600 hover:bg-blue-800 text-white px-6 py-3 rounded-xl font-bold transition duration-300"
//         >
//           + Increase
//         </button>

//       </div>
//     </div>
//   );
// }