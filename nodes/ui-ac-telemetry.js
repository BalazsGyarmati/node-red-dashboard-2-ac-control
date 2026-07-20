const cat = require('../dist/catalogue.cjs')

module.exports = function (RED) {
  // Serve the metric catalogue to the editor so the checkbox list never drifts from the model.
  // Owned by THIS package, so the telemetry widget's editor works with no device-core package
  // installed — the dashboard is self-sufficient.
  RED.httpAdmin.get('/gyb-ac/telemetry-metrics', RED.auth.needsPermission('ui-gyb-ac-telemetry.read'), (req, res) => {
    res.json(cat.TELEMETRY_METRICS.map(m => ({
      key: m.key, unit: m.unit, cumulative: !!m.cumulative, label: cat.t(m.i18n, 'en')
    })))
  })

  function UiAcTelemetryNode (config) {
    RED.nodes.createNode(this, config)
    const node = this
    const group = RED.nodes.getNode(config.group)
    if (!group) {
      node.error('ui-gyb-ac-telemetry: no group configured')
      return
    }
    // Display only — no output events.
    group.register(node, config, {})
  }

  RED.nodes.registerType('ui-gyb-ac-telemetry', UiAcTelemetryNode)
}
