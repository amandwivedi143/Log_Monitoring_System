FROM eclipse-temurin:21-jre-jammy

WORKDIR /app

COPY target/ai-analyser-1.0.0.jar app.jar

EXPOSE 8085

ENTRYPOINT ["java", "-jar", "app.jar"]
