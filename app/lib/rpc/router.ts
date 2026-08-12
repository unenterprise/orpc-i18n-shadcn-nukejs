import { os } from "@orpc/server";

export const router = {
  time: {
    getCurrent: os.handler(() => {
      return Date.now();
    }),
  },
};
