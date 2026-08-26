export default function Echo() {
  return (
    <main className="wrap">
      <pre>
        {`ECHO / listen
status: orphaned
ref: v0.0.1-echo
source: github.com/hxxdini/echo
found: echo

the example was deleted.
the ref remembers.

git show v0.0.1-echo:.env.example`}
        <span className="blink" />
      </pre>
    </main>
  );
}
