module.exports = function (RED) {
  function UiDaikinAcNode (config) {
    RED.nodes.createNode(this, config)
    const node = this
    const group = RED.nodes.getNode(config.group)
    if (!group) {
      node.error('ui-gyb-ac: no group configured')
      return
    }

    // Interactive widget: emit the canonical delta the user produced.
    // passthru is false so an incoming state message is NOT echoed to the output —
    // that would loop straight back into the controller core.
    const evts = {
      onAction: true,
      beforeSend: function (msg) { return msg }
    }

    group.register(node, config, evts)
  }

  RED.nodes.registerType('ui-gyb-ac', UiDaikinAcNode)
}
