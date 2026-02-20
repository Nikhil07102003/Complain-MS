package com.example.demo.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DocumentationController {

    @GetMapping("/")
    public String getDocumentation() {
        return "<html>" +
                "<head>" +
                "<title>TicketerPro API Documentation</title>" +
                "<style>" +
                "body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; max-width: 800px; margin: 0 auto; padding: 20px; background-color: #f4f7f6; }"
                +
                "h1 { color: #2563eb; border-bottom: 2px solid #2563eb; padding-bottom: 10px; }" +
                "h2 { color: #1d4ed8; margin-top: 30px; }" +
                ".section { background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); margin-bottom: 20px; }"
                +
                "code { background: #e5e7eb; padding: 2px 4px; border-radius: 4px; font-family: 'Courier New', Courier, monospace; }"
                +
                "pre { background: #1f2937; color: #f9fafb; padding: 15px; border-radius: 8px; overflow-x: auto; }" +
                ".method { font-weight: bold; color: #fff; padding: 3px 8px; border-radius: 4px; margin-right: 10px; }"
                +
                ".get { background: #10b981; }" +
                ".post { background: #3b82f6; }" +
                ".endpoint-item { margin-bottom: 20px; padding-bottom: 10px; border-bottom: 1px solid #eee; }" +
                "</style>" +
                "</head>" +
                "<body>" +
                "<h1>TicketerPro - Ticket Management System</h1>" +
                "<div class='section'>" +
                "<h2>Project Overview</h2>" +
                "<p>TicketerPro is a modern, clean, and efficient Ticket Management System designed to help teams track and resolve support requests with speed and clarity. Built with a Spring Boot backend and a React/Framer Motion frontend.</p>"
                +
                "</div>" +
                "<div class='section'>" +
                "<h2>API Endpoints</h2>" +

                "<div class='endpoint-item'>" +
                "<p><span class='method get'>GET</span> <code>/hello</code></p>" +
                "<p>A simple health check endpoint that returns a greeting.</p>" +
                "</div>" +

                "<div class='endpoint-item'>" +
                "<p><span class='method post'>POST</span> <code>/api/auth/signup</code></p>" +
                "<p>Registers a new user in the system.</p>" +
                "<p><strong>Request Body:</strong></p>" +
                "<pre>{\n  \"email\": \"user@example.com\",\n  \"password\": \"yourpassword\",\n  \"roles\": [\"ROLE_USER\"]\n}</pre>"
                +
                "</div>" +

                "<div class='endpoint-item'>" +
                "<p><span class='method post'>POST</span> <code>/api/auth/login</code></p>" +
                "<p>Authenticates a user and returns a JWT token for further requests.</p>" +
                "<p><strong>Request Body:</strong></p>" +
                "<pre>{\n  \"email\": \"user@example.com\",\n  \"password\": \"yourpassword\"\n}</pre>" +
                "<p><strong>Response:</strong> Returns a JWT token and user details.</p>" +
                "</div>" +

                "</div>" +
                "<div class='footer'>" +
                "<p>&copy; 2026 TicketerPro API Service Hub</p>" +
                "</div>" +
                "</body>" +
                "</html>";
    }
}
