package com.example.marksservice;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController @RequestMapping("/marks")
public class MarksController {
  private final List<Integer> data=new ArrayList<>(List.of(80,90));
  @GetMapping public List<Integer> all(){return data;}
  @GetMapping("/{id}") public Integer one(@PathVariable int id){return data.get(id);}
}
