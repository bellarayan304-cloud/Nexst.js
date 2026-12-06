
type Product = {
  id: number;
  title: string;
};

export default async function ProductsPage() {
  const response = await fetch(
    "https://dummyjson.com/products?limit=5"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const data: { products: Product[] } = await response.json();

  return (
    <main>
      <h1>Our Products</h1>

      <ul>
        {data.products.map((product) => (
          <li key={product.id}>
            {product.title}
          </li>
        ))}
      </ul>
    </main>
  );
}
