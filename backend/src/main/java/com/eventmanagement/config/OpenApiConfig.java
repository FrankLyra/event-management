package com.eventmanagement.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestTemplate;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI eventManagementOpenAPI() {
        return new OpenAPI().
                info(
                        new Info()
                .title("Event Management Api")
                .description("API REST para gerenciamento de eventos, " +
                                        "com suporte a operações de CRUD, " +
                                        "paginação e exclusão lógica.")
                                .version("1.0")
                );
    }
}
