import TravelService from "./travel-service";

declare global {
  // eslint-disable-next-line no-var
  var __travelService__: TravelService | undefined;
}

export function getTravelService() {
  if (!globalThis.__travelService__) {
    globalThis.__travelService__ = new TravelService();
  }
  return globalThis.__travelService__;
}
