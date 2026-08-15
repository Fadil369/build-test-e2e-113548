export default {
  async fetch(request: Request): Promise<Response> {
    return new Response(
      JSON.stringify({ ok: true, message: "Day 0: your Worker is alive. Now make it do something." }),
      { headers: { "content-type": "application/json" } }
    );
  },
};
