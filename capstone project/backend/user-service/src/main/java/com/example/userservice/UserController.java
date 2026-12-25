package com.example.userservice;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController @RequestMapping("/api/users") @CrossOrigin(origins="*")
public class UserController {
    @GetMapping("/{email}") public Map<String,Object> get(@PathVariable String email){
        Map<String,Object> u=new HashMap<>(); u.put("email",email); u.put("name","Demo User"); u.put("role","customer"); return u;
    }
}
