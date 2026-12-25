package com.example.studentservice;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Component;
@Component
public class StudentEventProducer {
  private final KafkaTemplate<String,String> kt;
  public StudentEventProducer(KafkaTemplate<String,String> kt){this.kt=kt;}
  public void send(String msg){ kt.send("student-events", msg); }
}
