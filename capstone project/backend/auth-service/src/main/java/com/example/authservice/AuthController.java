package com.example.authservice;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController @RequestMapping("/api/auth") @CrossOrigin(origins="*")
public class AuthController {
    @PostMapping("/register") public Map<String,Object> register(@RequestBody Map<String,String> b){
        Map<String,Object> r=new HashMap<>(); r.put("success",true); r.put("message","Registered"); r.put("email",b.get("email")); r.put("role",b.get("role")); return r;
    }
    @PostMapping("/login") public Map<String,Object> login(@RequestBody Map<String,String> b){
        Map<String,Object> r=new HashMap<>(); r.put("success",true); r.put("token","demo-jwt-token"); r.put("email",b.get("email")); r.put("role",b.get("role")); return r;
    }
}
