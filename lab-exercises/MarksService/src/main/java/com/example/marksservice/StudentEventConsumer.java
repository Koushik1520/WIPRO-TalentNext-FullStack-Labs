package com.example.marksservice;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;
@Component
public class StudentEventConsumer {
  @KafkaListener(topics="student-events", groupId="marks-group")
  public void listen(String msg){ System.out.println("Received: "+msg); }
}
