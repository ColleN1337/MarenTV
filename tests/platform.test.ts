import { describe, expect, it } from "vitest";
import type { PlatformAdapter } from "../src/platform/platform";
describe("platform contract",()=>{it("exposes a stable adapter shape",()=>{const adapter:PlatformAdapter={name:"Test runtime",isTv:true};expect(adapter.name).toBe("Test runtime");expect(adapter.isTv).toBe(true);});});