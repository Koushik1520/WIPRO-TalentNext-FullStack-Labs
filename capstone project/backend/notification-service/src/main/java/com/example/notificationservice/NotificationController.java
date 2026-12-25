package com.example.notificationservice;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController @RequestMapping("/api/notifications") @CrossOrigin(origins="*")
public class NotificationController {
    @PostMapping public Map<String,Object> send(@RequestBody Map<String,Object> b){ Map<String,Object> r=new HashMap<>(); r.put("success",true); r.put("message","Notification sent"); return r;}
}
