package com.example.studentservice;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import java.util.List;
@FeignClient(name="course-service")
public interface CourseClient { @GetMapping("/courses") List<String> courses(); }
@FeignClient(name="marks-service")
public interface MarksClient { @GetMapping("/marks") List<Integer> marks(); }
