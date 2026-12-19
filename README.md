# Parth 95

https://www.parthibannagesh.com/

Parth 95 is my personal portfolio presented as a Windows 95 desktop hosted with Vercel. Feel free to explore and reach out if you find any issues. :^-)

## Network Monitor (feature branch)

Run `npm run dev` and open **Network Monitor** on the desktop. The same `/api/network-diagnostics` handler runs in Vite locally and as a Node.js function on Vercel. It probes `www.parthibannagesh.com` using HTTPS HEAD and DNS lookups, validates TLS using Node's trust store, and inspects HTTP headers. The fixed target prevents visitors from supplying arbitrary probe destinations. In-flight requests are shared and results are cached for 30 seconds per function instance and at the CDN.

The dashboard refreshes every minute while open and retains the 30 latest distinct responses in the current app session. Sample availability is the proportion of observed responses with HTTP 2xx/3xx status, not a continuous uptime SLA. DNS, TCP, and TLS durations are measured from Node socket events; time to HTTP headers includes connection setup. No ICMP ping, traceroute, continuous background collection, or hardware probe is implemented yet.

For a deployment test, push this branch and use its Vercel preview URL. Verify `/api/network-diagnostics` returns JSON and the monitor renders the actual results before merging into main.
