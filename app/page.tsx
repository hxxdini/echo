export default function Home() {
  return (
    <main className="wrap">
      {/* ECHO does not live at / */}
      <pre>
        {`echo

nothing here`}
        <span className="blink" />
      </pre>
    </main>
  );
}
