// packages/angular/cli/src/commands/command-config.js
var RootCommands = {
  "add": {
    factory: () => import("./cli-BXJ4QAVH.js")
  },
  "analytics": {
    factory: () => import("./cli-WQLUNKYY.js")
  },
  "build": {
    factory: () => import("./cli-TPHMZG3Z.js"),
    aliases: ["b"]
  },
  "cache": {
    factory: () => import("./cli-QTO3LRFW.js")
  },
  "completion": {
    factory: () => import("./cli-ZUIERGSR.js")
  },
  "config": {
    factory: () => import("./cli-2U4F5OOI.js")
  },
  "deploy": {
    factory: () => import("./cli-DYHS7N3H.js")
  },
  "e2e": {
    factory: () => import("./cli-PWGDKYMI.js"),
    aliases: ["e"]
  },
  "extract-i18n": {
    factory: () => import("./cli-F2QLJNHF.js")
  },
  "generate": {
    factory: () => import("./cli-SZYM4YS7.js"),
    aliases: ["g"]
  },
  "lint": {
    factory: () => import("./cli-6S2G5C4Z.js")
  },
  "make-this-awesome": {
    factory: () => import("./cli-7KA47KOP.js")
  },
  "mcp": {
    factory: () => import("./cli-PZBAXDST.js")
  },
  "new": {
    factory: () => import("./cli-37IIQCKR.js"),
    aliases: ["n"]
  },
  "run": {
    factory: () => import("./cli-KJAC3MDS.js")
  },
  "serve": {
    factory: () => import("./cli-44QVCQYA.js"),
    aliases: ["dev", "s"]
  },
  "test": {
    factory: () => import("./cli-NN4OJQ4S.js"),
    aliases: ["t"]
  },
  "update": {
    factory: () => import("./cli-GFA2QMHK.js")
  },
  "version": {
    factory: () => import("./cli-5XWCZ6AO.js"),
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
