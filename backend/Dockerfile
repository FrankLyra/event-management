# Stage 1: Build
FROM eclipse-temurin:21-jdk-jammy AS build

WORKDIR /app

COPY .mvn/ .mvn/
COPY mvnw pom.xml ./

RUN sed -i 's/\r$//' mvnw && chmod +x mvnw

RUN ./mvnw -B dependency:go-offline

COPY src/ src/

RUN ./mvnw -B clean package -DskipTests


# Stage 2: Runtime
FROM eclipse-temurin:21-jre-jammy AS runtime

WORKDIR /app

RUN groupadd --system spring && \
    useradd --system --gid spring --no-create-home spring

COPY --from=build --chown=spring:spring \
    /app/target/*.jar /app/application.jar

USER spring

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "/app/application.jar"]