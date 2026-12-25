package com.example.enquiryservice;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController @RequestMapping("/api/enquiries") @CrossOrigin(origins="*")
public class EnquiryController {
    private final List<Map<String,Object>> enquiries=new ArrayList<>();
    @PostMapping public Map<String,Object> create(@RequestBody Map<String,Object> b){enquiries.add(b); Map<String,Object> r=new HashMap<>(); r.put("success",true); r.put("message","Enquiry submitted"); return r;}
    @GetMapping public List<Map<String,Object>> list(){return enquiries;}
}
