export default {
  async fetch(request) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    const url = new URL(request.url);

    if (url.pathname === "/") {
      return Response.json({
        name: "Money Engine AI",
        status: "online",
        version: "1.0",
        message: "Your backend is running."
      }, { headers: corsHeaders });
    }

    if (url.pathname === "/opportunities") {
      return Response.json({
        agent: "Opportunity Hunter",
        status: "ready",
        opportunities: [],
        message: "Opportunity discovery engine is ready for integration."
      }, { headers: corsHeaders });
    }

    return Response.json({
      error: "Endpoint not found"
    }, { status: 404, headers: corsHeaders });
  }
};
