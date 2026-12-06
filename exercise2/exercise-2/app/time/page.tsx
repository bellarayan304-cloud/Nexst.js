
export const dynamic = "force-dynamic";

export default function TimePage() {
  const currentTime = new Date().toLocaleTimeString();

  return (
    <main>
      <h1>SSR Simulation</h1>

      <h2>Current Server Time:</h2>

      <p>{currentTime}</p>
    </main>
  );
}
