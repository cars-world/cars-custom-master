# Changelog

## Unreleased

- With `CARS_HUB=on`, the master also serves `@rljson/server` at
  `/api/socket.io`, through the new `@cars-world/cars-master`; the
  environment reaches it unchanged
- Seed the example world `customWorld` of `@cars-world/cars-master` into
  an empty database: three manufacturers with one catalog each, eight cars per catalog; export `ready`
- Instantiate `@cars-world/cars-master` from GitHub Packages with the name
  and the greeting of this side, instead of an HTTP server of its own:
  the master gets its storage from `CARS_STORAGE`, `POST
  /api/storage/check` and `GET /health` without touching the storage
- The image build and the tests read `@cars-world` with a token: the
  image build as the build secret `npmrc`, the workflows with the token of
  the repo (`packages: read`)

- The image runs with `node` alone: npm, npx, corepack and yarn of the
  base image are removed, and its Alpine packages are upgraded while
  building: no high or critical findings with a fix
- `deploy.yaml` can be started by hand with Run workflow, to deploy
  `main` again
- A push to `main` builds the image and deploys it to `dev`: the
  workflow `deploy.yaml` calls the workflow `build` of `cars-deployment`
- `pnpm run build` passes: `tsconfig.json` names the Node.js types,
  which TypeScript 6 no longer loads by itself
- Move the repository to the GitHub organization `cars-world` and
  rename the package to `@cars-world/cars-custom-master`
- Build the image into the registry `crcars`, tagged with the version
- Name the stages `dev`, `test` and `prod` in the README
- Add the hello world after the setup of `cars-master`: the HTTP server with `GET /`, `GET /api/hello` and `GET /health`, `start()` and the Dockerfile
