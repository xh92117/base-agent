import { z } from "zod";

const gatewayConfigSchema = z.object({
  internalGatewayUrl: z.string().url(),
  trustedOrigins: z.array(z.string()).min(1),
});

export type GatewayConfig = z.infer<typeof gatewayConfigSchema>;

let _cached: GatewayConfig | null = null;

function getEnvWithLegacy(primaryKey: string, legacyKey: string) {
  const primary = process.env[primaryKey]?.trim();
  if (primary) return primary;
  return process.env[legacyKey]?.trim();
}

export function getGatewayConfig(): GatewayConfig {
  if (_cached) return _cached;

  const rawUrl = getEnvWithLegacy(
    "AGENT_BASE_INTERNAL_GATEWAY_BASE_URL",
    "DEER_FLOW_INTERNAL_GATEWAY_BASE_URL",
  );
  const internalGatewayUrl =
    rawUrl && rawUrl.length > 0
      ? rawUrl.replace(/\/+$/, "")
      : "http://127.0.0.1:8001";

  const rawOrigins = getEnvWithLegacy(
    "AGENT_BASE_TRUSTED_ORIGINS",
    "DEER_FLOW_TRUSTED_ORIGINS",
  );
  const trustedOrigins = rawOrigins
    ? rawOrigins
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : ["http://localhost:3000"];

  _cached = gatewayConfigSchema.parse({ internalGatewayUrl, trustedOrigins });
  return _cached;
}

export function isLocalAuthEnabled(): boolean {
  return process.env.NEXT_PUBLIC_ENABLE_LOCAL_AUTH === "true";
}
