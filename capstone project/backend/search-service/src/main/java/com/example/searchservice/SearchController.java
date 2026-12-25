package com.example.searchservice;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController @RequestMapping("/api/search") @CrossOrigin(origins="*")
public class SearchController {
    @GetMapping public List<Map<String,Object>> search(@RequestParam(required=false) String city,@RequestParam(required=false) String bhk){
        List<Map<String,Object>> r=new ArrayList<>();
        Map<String,Object> p=new HashMap<>(); p.put("id",1L); p.put("title","2BHK Apartment in Vijayawada"); p.put("city",city); p.put("bhk",bhk); p.put("price",4500000); p.put("type","SALE"); p.put("category","APARTMENT"); r.add(p); return r;
    }
}
