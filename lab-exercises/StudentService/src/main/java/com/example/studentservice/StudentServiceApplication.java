package com.example.studentservice;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;
@SpringBootApplication @EnableFeignClients
public class StudentServiceApplication { public static void main(String[] a){SpringApplication.run(StudentServiceApplication.class,a);} }
