# Use an official Node runtime as a parent image
FROM node:18-alpine

# Set the working directory to /app
WORKDIR /app

# Copy package.json and package-lock.json to the container
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy the rest of the application code to the container
COPY . .

# Build the production version of the application
RUN npm run build

# Expose port 5173 to the outside world
EXPOSE 5173

# Run the command to start the server
CMD ["npm", "run", "prod"]
