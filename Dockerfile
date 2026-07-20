# ── Stage 1: build the static site ─────────────────────────────
FROM node:20-alpine AS build
WORKDIR /app

# Install deps (cached unless package files change)
COPY package*.json ./
RUN npm install

# Build
COPY . .
# Gemini key can be baked at build time (Vite inlines VITE_* vars).
# Pass with: docker build --build-arg VITE_GEMINI_API_KEY=xxxx .
ARG VITE_GEMINI_API_KEY
ENV VITE_GEMINI_API_KEY=$VITE_GEMINI_API_KEY
RUN npm run build

# ── Stage 2: serve with nginx ──────────────────────────────────
FROM nginx:alpine AS runner
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK CMD wget -q --spider http://localhost/ || exit 1
CMD ["nginx", "-g", "daemon off;"]
