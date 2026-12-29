FROM node:20-alpine

WORKDIR /app

COPY package.json ./
COPY bin ./bin
COPY src ./src

CMD ["node", "/app/bin/ideagrasp-mcp.mjs"]
