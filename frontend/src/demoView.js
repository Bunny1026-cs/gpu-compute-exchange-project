export const demoView = import.meta.env.VITE_DEMO_VIEW === "true";

export function slotName(slot, executionMode = slot?.executionMode) {
  if (demoView && slot && executionMode === "real_cpu_test") return "Matrix compute worker";
  return slot?.gpuModel;
}
