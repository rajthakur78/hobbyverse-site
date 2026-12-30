package com.hobbyverse.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.ViewControllerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.List;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    private static final Logger log = LoggerFactory.getLogger(WebConfig.class);

    private final String frontendDir;

    public WebConfig(@Value("${hobbyverse.frontend-dir:../frontend}") String frontendDir) {
        this.frontendDir = frontendDir;
    }

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        Path directory = resolveFrontendDirectory();
        if (directory == null) {
            log.warn("Frontend directory '{}' was not found. The REST API still runs under /api.", frontendDir);
            return;
        }
        String location = directory.toUri().toString();
        if (!location.endsWith("/")) {
            location = location + "/";
        }
        registry.addResourceHandler("/**")
                .addResourceLocations(location)
                .setCachePeriod(0);
        log.info("Serving HobbyVerse frontend from {}", directory);
    }

    @Override
    public void addViewControllers(ViewControllerRegistry registry) {
        registry.addViewController("/").setViewName("forward:/index.html");
    }

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOriginPatterns("*")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .maxAge(3600);
    }

    private Path resolveFrontendDirectory() {
        List<Path> candidates = new ArrayList<>();
        Path configured = Paths.get(frontendDir);
        if (configured.isAbsolute()) {
            candidates.add(configured.normalize());
        } else {
            candidates.add(configured.toAbsolutePath().normalize());
            candidates.add(Paths.get("backend").resolve(configured).toAbsolutePath().normalize());
            candidates.add(Paths.get("frontend").toAbsolutePath().normalize());
            Path fromCodeSource = codeSourceFrontendCandidate();
            if (fromCodeSource != null) {
                candidates.add(fromCodeSource);
            }
        }
        for (Path candidate : candidates) {
            if (Files.isDirectory(candidate) && Files.isRegularFile(candidate.resolve("index.html"))) {
                return candidate;
            }
        }
        return null;
    }

    private Path codeSourceFrontendCandidate() {
        try {
            Path classes = Paths.get(WebConfig.class.getProtectionDomain().getCodeSource().getLocation().toURI());
            return classes.resolve("../../../frontend").normalize().toAbsolutePath();
        } catch (Exception ex) {
            return null;
        }
    }
}
