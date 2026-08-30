export const GovernancePipelineController = {
  process: (action, registry, resolver) => {
    const rule = registry.governance[action.type];
    if (!rule) throw new Error(`Unknown governance action: ${action.type}`);

    const mod = resolver.resolve(rule.capability);
    return mod.execute(rule.action, action.payload);
  }
};
