# NousGate on Railway (or any Docker host): one container serves the website and the /api/ endpoints.
FROM eclipse-temurin:21-jdk AS build
WORKDIR /app/backend
COPY backend/src src
RUN find src -name "*.java" > sources.txt && javac -encoding UTF-8 -d out @sources.txt

FROM eclipse-temurin:21-jre
WORKDIR /app
COPY . .
COPY --from=build /app/backend/out backend/out
RUN chmod +x start.sh
CMD ["./start.sh"]
