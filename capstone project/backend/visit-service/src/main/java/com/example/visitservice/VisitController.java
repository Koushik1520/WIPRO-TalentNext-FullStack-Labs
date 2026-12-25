package com.example.visitservice;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController @RequestMapping("/api/visits") @CrossOrigin(origins="*")
public class VisitController {
    private final List<Map<String,Object>> visits=new ArrayList<>();
    @PostMapping public Map<String,Object> book(@RequestBody Map<String,Object> b){visits.add(b); Map<String,Object> r=new HashMap<>(); r.put("success",true); r.put("message","Site visit scheduled"); return r;}
    @GetMapping public List<Map<String,Object>> list(){return visits;}
}
