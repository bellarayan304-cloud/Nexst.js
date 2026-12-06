
import { Suspense } from "react";

async function SlowComponent() {
  await new Promise((resolve) =>
    setTimeout(resolve, 3000)
  );

  return (
    <div>
      <h2>Data Loaded Successfully!</h2>
      <p>The component took 3 seconds to load.</p>
    </div>
  );
}

export default function StreamingPage() {
  return (
    <main>
      <h1>Streaming Exercise</h1>

      <p>This content loads immediately.</p>

      <Suspense fallback={<p>Loading...</p>}>
        <SlowComponent />
      </Suspense>
    </main>
  );
}
