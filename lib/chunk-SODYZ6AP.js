// packages/angular/cli/src/commands/command-config.js
var RootCommands = {
  "add": {
    factory: () => import("./cli-YO3YBGXK.js")
  },
  "analytics": {
    factory: () => import("./cli-PKH2FGHC.js")
  },
  "build": {
    factory: () => import("./cli-ZIYVIO2P.js"),
    aliases: ["b"]
  },
  "cache": {
    factory: () => import("./cli-RW52V2TY.js")
  },
  "completion": {
    factory: () => import("./cli-UZFRAXRE.js")
  },
  "config": {
    factory: () => import("./cli-VY4SDEFM.js")
  },
  "deploy": {
    factory: () => import("./cli-MVC74MNP.js")
  },
  "e2e": {
    factory: () => import("./cli-KLGJ4GGX.js"),
    aliases: ["e"]
  },
  "extract-i18n": {
    factory: () => import("./cli-R225PR3D.js")
  },
  "generate": {
    factory: () => import("./cli-WKDX2R7Z.js"),
    aliases: ["g"]
  },
  "lint": {
    factory: () => import("./cli-76R7B5QE.js")
  },
  "make-this-awesome": {
    factory: () => import("./cli-5IRQODGV.js")
  },
  "mcp": {
    factory: () => import("./cli-L7D4YYW3.js")
  },
  "new": {
    factory: () => import("./cli-RH7IU3D6.js"),
    aliases: ["n"]
  },
  "run": {
    factory: () => import("./cli-JQR2SIBA.js")
  },
  "serve": {
    factory: () => import("./cli-DN6DCSVT.js"),
    aliases: ["dev", "s"]
  },
  "test": {
    factory: () => import("./cli-C5E4G5LV.js"),
    aliases: ["t"]
  },
  "update": {
    factory: () => import("./cli-WHY644TN.js")
  },
  "version": {
    factory: () => import("./cli-NADFEZBD.js"),
    aliases: ["v"]
  }
};
var RootCommandsAliases = Object.values(RootCommands).reduce((prev, current) => {
  current.aliases?.forEach((alias) => {
    prev[alias] = current;
  });
  return prev;
}, {});

export {
  RootCommands,
  RootCommandsAliases
};
/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
