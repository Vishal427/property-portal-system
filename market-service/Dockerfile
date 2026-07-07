FROM maven:3.9.5-eclipse-temurin-21 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn -B package -DskipTests

FROM eclipse-temurin:21-jre-jammy
WORKDIR /app
COPY --from=build /app/target/market-service-0.0.1-SNAPSHOT.jar ./market-service.jar
EXPOSE 8002
ENTRYPOINT ["java", "-jar", "market-service.jar"]
