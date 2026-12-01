// @license
// Copyright (c) 2026 Rljson
//
// Use of this source code is governed by terms that can be
// found in the LICENSE file in the root of this package.

import {
  defaultPort,
  ready,
  start as startMaster,
  type WorldCfg,
} from '@cars-world/cars-master';

import { Server } from 'node:http';

import { hello } from './cars-custom-master.ts';

export { defaultPort, ready };

/**
 * The example world of the custom side: three manufacturers with one catalog each, every catalog in
 * two model years, eight cars per catalog
 */
export const customWorld: WorldCfg = {
  manufacturers: { count: 3, catalogsPerManufacturer: 1 },
  catalogs: { carsPerCatalog: 8, revisions: { count: 1 } },
  layers: { parts: false, cad: false, workshops: false },
};

/**
 * Starts the master of the custom side, where released catalogs are
 * edited further for the customers: `cars-master` with the name and the
 * greeting of this side.
 * The storage comes from the environment, see `CARS_STORAGE` of
 * `@cars-world/cars-master`.
 * @param env - The environment; `PORT` selects the port
 * @param log - Where the start messages go
 * @returns The listening server
 */
export function start(
  env: Record<string, string | undefined> = process.env,
  log: (message: string) => void = console.log,
): Promise<Server> {
  return startMaster({
    env,
    log,
    name: 'cars-custom-master',
    greeting: hello(),
    world: customWorld,
  });
}
