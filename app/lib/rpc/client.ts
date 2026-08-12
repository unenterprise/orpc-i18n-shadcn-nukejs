import { createORPCClient } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import { createRouterClient } from "@orpc/server";
import type { RouterClient } from "@orpc/server";
import { router } from "./router";

const isServer = typeof window === "undefined";

export const orpc: RouterClient<typeof router> = isServer
  ? createRouterClient(router)
  : createORPCClient(new RPCLink({ url: `${window.location.origin}/rpc` }));
