package com.example.studentmanagement;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.*;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import java.util.List;

@RestController
@RequestMapping("/students")
public class StudentController {
    @Autowired private StudentService service;
    @Autowired private StudentRepository repo;

    @Operation(summary="Get all students")
    @GetMapping
    public List<Student> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public Student getOne(@PathVariable Long id) { return service.get(id); }

    @Operation(summary="Create student")
    @PostMapping
    public Student create(@Valid @RequestBody Student s) { return service.create(s); }

    @PutMapping("/{id}")
    public Student update(@PathVariable Long id, @Valid @RequestBody Student s) { s.setStudentId(id); return repo.save(s); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }

    @GetMapping("/department/{dept}")
    public List<Student> byDept(@PathVariable String dept) { return repo.findByDepartment(dept); }

    @GetMapping("/name/{name}")
    public List<Student> byName(@PathVariable String name) { return repo.findByStudentName(name); }

    @GetMapping("/marks/{marks}")
    public List<Student> byMarks(@PathVariable double marks) { return repo.findByMarksGreaterThan(marks); }

    @GetMapping("/page")
    public Page<Student> page(@RequestParam int page, @RequestParam int size) {
        return repo.findAll(PageRequest.of(page, size));
    }

    @GetMapping("/sort/name")
    public List<Student> sortByName() { return repo.findAll(Sort.by("studentName")); }

    @GetMapping("/sort/marks")
    public List<Student> sortByMarks() { return repo.findAll(Sort.by("marks")); }
}


