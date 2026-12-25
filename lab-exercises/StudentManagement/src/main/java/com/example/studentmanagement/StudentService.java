package com.example.studentmanagement;

import com.example.studentmanagement.exception.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class StudentService {
    @Autowired private StudentRepository repo;

    public Student create(Student s){
        if(s.getMarks()<0||s.getMarks()>100) throw new InvalidMarksException("Marks must be 0-100");
        if(repo.findByStudentName(s.getStudentName()).stream().anyMatch(x->x.getEmail().equals(s.getEmail()))) throw new DuplicateStudentException("Duplicate");
        return repo.save(s);
    }
    public Student get(Long id){ return repo.findById(id).orElseThrow(()->new StudentNotFoundException("Not found")); }
    public List<Student> getAll(){ return repo.findAll(); }
    public void delete(Long id){ if(!repo.existsById(id)) throw new StudentNotFoundException("Not found"); repo.deleteById(id); }
}
