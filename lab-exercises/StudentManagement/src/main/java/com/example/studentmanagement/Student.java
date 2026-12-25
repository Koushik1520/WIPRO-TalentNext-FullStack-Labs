package com.example.studentmanagement;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.util.*;
@Entity
public class Student {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long studentId;
    @NotBlank private String studentName;
    private String departmentName;
    @Email private String email;
    @Min(0) @Max(100) private double marks;
    @OneToOne(cascade=CascadeType.ALL)
    private Address address;
    @ManyToOne
    private Department department;
    @ManyToMany
    @JoinTable(name="student_course",
        joinColumns=@JoinColumn(name="student_id"),
        inverseJoinColumns=@JoinColumn(name="course_id"))
    private List<Course> courses = new ArrayList<>();
    public Long getStudentId(){return studentId;} public void setStudentId(Long id){this.studentId=id;}
    public String getStudentName(){return studentName;} public void setStudentName(String n){this.studentName=n;}
    public String getDepartment(){return departmentName;} public void setDepartment(String d){this.departmentName=d;}
    public String getEmail(){return email;} public void setEmail(String e){this.email=e;}
    public double getMarks(){return marks;} public void setMarks(double m){this.marks=m;}
    public Address getAddress(){return address;} public void setAddress(Address a){this.address=a;}
    public Department getDepartmentEntity(){return department;} public void setDepartmentEntity(Department d){this.department=d;}
    public List<Course> getCourses(){return courses;} public void setCourses(List<Course> c){this.courses=c;}
}
