# base stage
FROM node:24-slim AS base

# set working directory
WORKDIR /app

# install pnpm
RUN corepack enable
# copy package configuration and lockfile
COPY package.json pnpm-lock.yaml ./


# development stage
FROM base AS dev

# install all dependencies
RUN pnpm install --frozen-lockfile --allow-build=esbuild,bcrypt,@scarf/scarf

# copy application source code
COPY . .

# expose application port
EXPOSE 5000

# start development server with hot reload
CMD ["pnpm", "dev"]


# build stage
FROM base AS build

# install all dependencies
RUN pnpm install --frozen-lockfile --allow-build=esbuild,bcrypt,@scarf/scarf

# copy application source code
COPY . .

# build production files
RUN pnpm build


# production stage
FROM node:24-slim AS prod

# set working directory
WORKDIR /app

# install pnpm
RUN corepack enable
# copy package configuration and lockfile
COPY package.json pnpm-lock.yaml ./

# install production dependencies only
RUN pnpm install --prod --frozen-lockfile --allow-build=bcrypt,@scarf/scarf

# copy compiled application from build stage
COPY --from=build /app/dist ./dist

# set production environment
ENV NODE_ENV=production

# expose application port
EXPOSE 5000

# start production server
CMD ["node", "dist/server.js"]
