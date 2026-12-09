// packages/angular/cli/src/commands/command-config.js
var RootCommands = {
  "add": {
    factory: () => import("./cli-HRXUAAYE.js")
  },
  "analytics": {
    factory: () => import("./cli-2XWN7FP5.js")
  },
  "build": {
    factory: () => import("./cli-DEYAW73W.js"),
    aliases: ["b"]
  },
  "cache": {
    factory: () => import("./cli-IUQEYJIZ.js")
  },
  "completion": {
    factory: () => import("./cli-S3VQEC22.js")
  },
  "config": {
    factory: () => import("./cli-EBRDWR2M.js")
  },
  "deploy": {
    factory: () => import("./cli-JY4G2IGJ.js")
  },
  "e2e": {
    factory: () => import("./cli-EITLXDO3.js"),
    aliases: ["e"]
  },
  "extract-i18n": {
    factory: () => import("./cli-BWDVPZUS.js")
  },
  "generate": {
    factory: () => import("./cli-LZCFKNIC.js"),
    aliases: ["g"]
  },
  "lint": {
    factory: () => import("./cli-2HGADEGO.js")
  },
  "make-this-awesome": {
    factory: () => import("./cli-WILA6TTM.js")
  },
  "mcp": {
    factory: () => import("./cli-DOVQPQQF.js")
  },
  "new": {
    factory: () => import("./cli-23PPYLMJ.js"),
    aliases: ["n"]
  },
  "run": {
    factory: () => import("./cli-ALIMDMH5.js")
  },
  "serve": {
    factory: () => import("./cli-6JJJQR7E.js"),
    aliases: ["dev", "s"]
  },
  "test": {
    factory: () => import("./cli-ZIVIP2O6.js"),
    aliases: ["t"]
  },
  "update": {
    factory: () => import("./cli-2E7DPIO4.js")
  },
  "version": {
    factory: () => import("./cli-V3P55RYV.js"),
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
