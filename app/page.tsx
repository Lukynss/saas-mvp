export default function Home() {
  return (
    <main style={{ fontFamily: "sans-serif", maxWidth: 640, margin: "80px auto", padding: "0 24px" }}>
      <h1>SaaS MVP</h1>
      <p>Hello world. The skeleton is live.</p>
      <p>
        <a href="/api/health">GET /api/health</a>
      </p>
    </main>
  );
}
