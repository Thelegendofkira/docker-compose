FROM node:20-alpine

WORKDIR /app

# Copy package files first to leverage Docker caching
COPY ./package.json ./package.json
COPY ./package-lock.json ./package-lock.json

# Install dependencies
RUN npm install

# Copy the rest of your app code
# IMPORTANT: This copies your local 'prisma/migrations' folder into the image
COPY . .


RUN npx prisma generate

# Build the TypeScript code
RUN npm run build 

EXPOSE 3000


CMD ["sh", "-c", "npx prisma migrate deploy && npm run start"]