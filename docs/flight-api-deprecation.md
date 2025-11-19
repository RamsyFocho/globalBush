### Flight API route deprecation note

The following API routes are kept temporarily for backward compatibility:

- `app/api/travelopro/airports/route.ts`
- `app/api/travelopro/airlines/route.ts`
- `app/api/travelopro/flight-availability/route.ts`
- `app/api/travelopro/trip-details/[id]/route.ts`

Status:
- React Query hooks now call Travelopro directly for airports and airlines via axios.
- Trip details are fetched via the server action `getTripDetailsServer`; the route remains for compatibility.
- Flight availability still uses `/api/travelopro/flight-availability` until the external endpoint is confirmed; plan to remove this route once migrated.

Plan:
- Migrate clients to use server actions in `app/actions/flight-search.ts`.
- Remove the above routes once all clients have switched.

Benefits:
- Fewer network hops and unified caching via server actions.
- Clearer separation of server and client responsibilities.


============================
|| GRID ||
============================

### Flight API proxy routes

The following API routes remain in service and proxy Travelopro so that legacy clients
and unauthenticated contexts can continue to function without depending on server actions:

- `app/api/travelopro/airports/route.ts`
- `app/api/travelopro/airlines/route.ts`
- `app/api/travelopro/flight-availability/route.ts`
- `app/api/travelopro/trip-details/[id]/route.ts`

Status:
- Server actions in `app/actions/flight-search.ts` continue to call Travelopro directly in production.
- These API routes mirror the same payloads and should be kept feature-parity with the server actions.

Usage guidance:
- Prefer the server actions for new code when you control the execution environment.
- Fall back to the API routes for clients that cannot invoke server actions (e.g. static sites, third-party integrations).
- When updating Travelopro payload contracts, update both the server actions and these proxy routes.

This ensures both integration paths remain reliable while we monitor production behaviour.

