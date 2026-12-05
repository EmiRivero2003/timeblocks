import { makeHandlers } from "@/lib/timeblocks-api";
const handlers = makeHandlers("schedule_blocks");
export const GET = handlers.GET;
export const POST = handlers.POST;
export const PATCH = handlers.PATCH;
export const DELETE = handlers.DELETE;
