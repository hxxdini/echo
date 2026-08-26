import { ECHO_KEY, computeScore, parseFound, roast, tweetText, verdict } from "@/lib/rate";

export default function RatePage({
  searchParams,
}: {
  searchParams: { key?: string; found?: string };
}) {
  const key = searchParams.key ?? "";
  const found = parseFound(searchParams.found);
  const ok = key === ECHO_KEY;

  if (!key) {
    return (
      <main className="wrap">
        <pre>
          {`ECHO / rate
key required

usage:
  /rate?key=...&found=jwt,shadow,tag

found accepts:
  jwt shadow wellknown robots echo
  header comment tag nested mode source`}
          <span className="blink" />
        </pre>
      </main>
    );
  }

  if (!ok) {
    return (
      <main className="wrap">
        <pre>
          {`ECHO / rate
score: 0/10
verdict: REJECTED
roast: wrong key. you copied a comment.`}
          <span className="blink" />
        </pre>
      </main>
    );
  }

  const score = computeScore(found);
  const line = roast(score, found);
  const card = `/card?found=${encodeURIComponent(found.join(","))}`;
  const tweet = tweetText(score, line);

  return (
    <main className="wrap">
      <pre>
        {`ECHO / rate
key: accepted
found: ${found.length ? found.join(", ") : "(none)"}
score: ${score}/10
verdict: ${verdict(score)}
roast: ${line}`}
      </pre>
      <div className="card-frame">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={card} alt={`investigator rating ${score}/10`} />
      </div>
      <div className="actions">
        <a
          href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(tweet)}`}
          target="_blank"
          rel="noreferrer"
        >
          post the rating →
        </a>
        <a href={card} target="_blank" rel="noreferrer">
          open card
        </a>
      </div>
    </main>
  );
}
