package com.example.studentservice;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController @RequestMapping("/students")
public class StudentController {
  private final List<String> data=new ArrayList<>(List.of("Student1","Student2"));
  @GetMapping public List<String> all(){return data;}
  @GetMapping("/{id}") public String one(@PathVariable int id){return data.get(id);}
  @PostMapping public String add(@RequestBody String s){data.add(s);return s;}
}
