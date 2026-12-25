package com.example.visitservice;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.netflix.eureka.EnableEurekaClient;
@SpringBootApplication @EnableEurekaClient
public class VisitServiceApplication { public static void main(String[] a){SpringApplication.run(VisitServiceApplication.class,a);} }
