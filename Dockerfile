FROM node:22-alpine
WORKDIR /app
COPY --chown=node:node . .
USER node
ENV NODE_ENV=production PORT=5173
EXPOSE 5173
CMD ["npm", "start"]
