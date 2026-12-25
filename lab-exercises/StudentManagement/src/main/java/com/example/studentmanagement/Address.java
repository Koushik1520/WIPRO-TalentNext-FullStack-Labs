package com.example.studentmanagement;
import jakarta.persistence.*;
import java.util.*;
@Entity
public class Address {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String city; private String state;
    public Long getId(){return id;} public void setId(Long id){this.id=id;}
    public String getCity(){return city;} public void setCity(String c){this.city=c;}
    public String getState(){return state;} public void setState(String s){this.state=s;}
}
