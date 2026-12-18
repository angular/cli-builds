// packages/angular/cli/src/commands/command-config.js
var RootCommands = {
  "add": {
    factory: () => import("./cli-BXJ4QAVH.js")
  },
  "analytics": {
    factory: () => import("./cli-WQLUNKYY.js")
  },
  "build": {
    factory: () => import("./cli-SI5ZKT7Q.js"),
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
    factory: () => import("./cli-VOWNXI32.js"),
    aliases: ["e"]
  },
  "extract-i18n": {
    factory: () => import("./cli-F2QLJNHF.js")
  },
  "generate": {
    factory: () => import("./cli-FINOCWO2.js"),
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
    factory: () => import("./cli-C5S2I4UO.js"),
    aliases: ["n"]
  },
  "run": {
    factory: () => import("./cli-KJAC3MDS.js")
  },
  "serve": {
    factory: () => import("./cli-W3LLSOZV.js"),
    aliases: ["dev", "s"]
  },
  "test": {
    factory: () => import("./cli-KJQ22XPJ.js"),
    aliases: ["t"]
  },
  "update": {
    factory: () => import("./cli-6TPKV5WV.js")
  },
  "version": {
    factory: () => import("./cli-GJUQS7IG.js"),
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
