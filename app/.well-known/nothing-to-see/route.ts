export function GET() {
  const body = `disallowed does not mean gone
see /robots.txt

found=wellknown
`;
  return new Response(body, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "X-Hint": "git",
      "X-Echo-Next": "/robots.txt",
    },
  });
}
