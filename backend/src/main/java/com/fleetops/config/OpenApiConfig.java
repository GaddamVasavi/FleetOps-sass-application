package com.fleetops.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI customOpenAPI() {
        final String securitySchemeName = "bearerAuth";
        return new OpenAPI()
                .info(new Info()
                        .title("FleetOps Enterprise Fleet & Logistics Management SaaS API")
                        .version("1.0.0")
                        .description("Comprehensive REST API documentation for multi-tenant fleet operations, dispatch, IoT telemetry, warehouse inventory, fuel, maintenance, billing, and safety compliance.")
                        .contact(new Contact()
                                .name("FleetOps Enterprise Engineering")
                                .email("engineering@fleetops.io")
                                .url("https://fleetops.io"))
                        .license(new License()
                                .name("Proprietary Enterprise License")
                                .url("https://fleetops.io/terms")))
                .addSecurityItem(new SecurityRequirement().addList(securitySchemeName))
                .schemaRequirement(securitySchemeName, new SecurityScheme()
                        .name(securitySchemeName)
                        .type(SecurityScheme.Type.HTTP)
                        .scheme("bearer")
                        .bearerFormat("JWT"));
    }
}
