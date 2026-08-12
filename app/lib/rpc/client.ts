import { createORPCClient } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import type { RouterClient } from "@orpc/server";
import type { router } from "./router";

const baseURL =
  typeof window !== "undefined"
    ? `${window.location.origin}/rpc`
    : process.env.RPC_URL || "http://localhost:3000/rpc";

const link = new RPCLink({ url: baseURL });

export const orpc: RouterClient<typeof router> = createORPCClient(link);
