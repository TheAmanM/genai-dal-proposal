# GenAI DAL Proposal

This repository is designed to illustrate why using a dedicated data access layer is better than using API routes for **GET** requests, whether they're called from the client or the server side.

## Issues with API Routes

There is nothing wrong with API routes, they are the foundation of all client-server communication. However, NextJS makes it really easy to call these endpoints with some added benefits.

Here are some benefits:

1. Avoiding extra "layers": Building an API layer introduces an extra problem, which is now we have three layers: The client, the server and the API layer. The idea of data being transferred from the API to the server and then to the client, which is unnecessary.

2. Latency: By invoking an endpoint on the server side that hits an API endpoint, this architecture makes it so that another serverless instance is invoked to handle the API endpoint alone. That would mean we're spinning up two separate instances to deal with one single data point, and if a page requires three sources of data, that would require 4 or even 6 instances depending on how we architect it.

3. Security: Creating endpoints would require us to handle security on those endpoints. With a data access layer that's dedicated to handling get requests alone, we don't need to do this. This is because all data access layer files will import 'server-only' that makes it so that the function can only be imported from the server, stopping any possibilities of the client invoking the function.

4. End-to-End Type Safety: By creating functions [and using the Supabase type system](https://supabase.com/docs/guides/api/rest/generating-types), we avoid the problem of types. We could implement a shared typing system if we continue with using API endpoints, but that issues even more hassle with checking the returned JSON type on the endpoint and then casting on the fetch level. In the example shown, the functions are fully type safe due to the nature of a data access layer, preventing any type issues.
