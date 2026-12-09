/**
 * AdminTools layout tweak: move the sidebar to the right (east).
 *
 * Instead of replacing the whole `modx-layout` type (which breaks on MODX
 * upgrades), patch only `getWest` on the MODx.Layout prototype via Ext.override.
 */
(function () {
    if (!Ext || !MODx || !MODx.Layout || !MODx.Layout.prototype) {
        if (typeof console !== 'undefined' && console.warn) {
            console.warn('AdminTools: MODx.Layout not available, skipping sidebar move.');
        }
        return;
    }

    Ext.override(MODx.Layout, {
        getWest: function (config) {
            config = config || {};
            var tabs = [];
            if (MODx.perm && MODx.perm.resource_tree) {
                tabs.push({
                    title: _('resources'),
                    xtype: 'modx-tree-resource',
                    id: 'modx-resource-tree'
                });
                config.showTree = true;
            }
            if (MODx.perm && MODx.perm.element_tree) {
                tabs.push({
                    title: _('elements'),
                    xtype: 'modx-tree-element',
                    id: 'modx-tree-element'
                });
                config.showTree = true;
            }
            if (MODx.perm && MODx.perm.file_tree) {
                tabs.push({
                    title: _('files'),
                    xtype: 'modx-panel-filetree',
                    id: 'modx-file-tree'
                });
                config.showTree = true;
            }
            var activeTab = 0;
            var region = (typeof sideBarRegion !== 'undefined' && sideBarRegion) ? sideBarRegion : 'west';

            return {
                region: region,
                applyTo: 'modx-leftbar',
                id: 'modx-leftbar-tabs',
                split: true,
                width: 310,
                minSize: 288,
                maxSize: 800,
                autoScroll: true,
                unstyled: true,
                collapseMode: 'mini',
                useSplitTips: true,
                monitorResize: true,
                layout: 'anchor',
                items: [{
                    xtype: 'modx-tabs',
                    plain: true,
                    defaults: {
                        autoScroll: true,
                        fitToFrame: true
                    },
                    id: 'modx-leftbar-tabpanel',
                    border: false,
                    anchor: '100%',
                    activeTab: activeTab,
                    stateful: true,
                    stateEvents: ['tabchange'],
                    getState: function () {
                        return { activeTab: this.items.indexOf(this.getActiveTab()) };
                    },
                    items: tabs
                }],
                getState: function () {
                    return { collapsed: this.collapsed, width: this.width };
                },
                listeners: {
                    beforestatesave: this.onBeforeSaveState,
                    scope: this
                }
            };
        }
    });
})();
