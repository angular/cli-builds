// packages/angular/cli/src/commands/command-config.js
var RootCommands = {
  "add": {
    factory: () => import("./cli-QBKKMPV5.js")
  },
  "analytics": {
    factory: () => import("./cli-HIMAODN5.js")
  },
  "build": {
    factory: () => import("./cli-CMLW4AWW.js"),
    aliases: ["b"]
  },
  "cache": {
    factory: () => import("./cli-IEP7PEQL.js")
  },
  "completion": {
    factory: () => import("./cli-DBI6OHC6.js")
  },
  "config": {
    factory: () => import("./cli-B44CZTYE.js")
  },
  "deploy": {
    factory: () => import("./cli-C6NAAPL3.js")
  },
  "e2e": {
    factory: () => import("./cli-RFWVPOBP.js"),
    aliases: ["e"]
  },
  "extract-i18n": {
    factory: () => import("./cli-AMMTLG4M.js")
  },
  "generate": {
    factory: () => import("./cli-374ZBPKJ.js"),
    aliases: ["g"]
  },
  "lint": {
    factory: () => import("./cli-WWQZV46U.js")
  },
  "make-this-awesome": {
    factory: () => import("./cli-UEKX7RDJ.js")
  },
  "mcp": {
    factory: () => import("./cli-GIOI7EHG.js")
  },
  "new": {
    factory: () => import("./cli-OSO3EJSO.js"),
    aliases: ["n"]
  },
  "run": {
    factory: () => import("./cli-JAKROBAJ.js")
  },
  "serve": {
    factory: () => import("./cli-2FU2B7AE.js"),
    aliases: ["dev", "s"]
  },
  "test": {
    factory: () => import("./cli-KOO6KPTL.js"),
    aliases: ["t"]
  },
  "update": {
    factory: () => import("./cli-XCOQ7BFM.js")
  },
  "version": {
    factory: () => import("./cli-4US45BPN.js"),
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
