package com.example.courseservice;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController @RequestMapping("/courses")
public class CourseController {
  private final List<String> data=new ArrayList<>(List.of("Course1","Course2"));
  @GetMapping public List<String> all(){return data;}
  @GetMapping("/{id}") public String one(@PathVariable int id){return data.get(id);}
}
