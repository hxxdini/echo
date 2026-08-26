export default function Shadow() {
  return (
    <main className="wrap">
      {/* the vault was never a vault. it was a ref. */}
      {/* found=comment */}
      <pre>
        {`ECHO / shadow
status: listening

you decoded the key.
that was the door, not the house.

if you can hear this, check
what this host disallows.`}
        <span className="blink" />
      </pre>
      <script
        dangerouslySetInnerHTML={{
          __html: `console.log("ECHO still listening. found=shadow");`,
        }}
      />
    </main>
  );
}
