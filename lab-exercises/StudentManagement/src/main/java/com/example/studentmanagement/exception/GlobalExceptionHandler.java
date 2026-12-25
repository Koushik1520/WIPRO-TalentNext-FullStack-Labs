package com.example.studentmanagement.exception;

import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.MethodArgumentNotValidException;
import java.util.*;

@ControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(StudentNotFoundException.class)
    public ResponseEntity<String> handleNotFound(StudentNotFoundException ex){ return ResponseEntity.status(404).body(ex.getMessage()); }
    @ExceptionHandler(DuplicateStudentException.class)
    public ResponseEntity<String> handleDup(DuplicateStudentException ex){ return ResponseEntity.status(409).body(ex.getMessage()); }
    @ExceptionHandler(InvalidMarksException.class)
    public ResponseEntity<String> handleMarks(InvalidMarksException ex){ return ResponseEntity.status(400).body(ex.getMessage()); }
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String,String>> handleValidation(MethodArgumentNotValidException ex){
        Map<String,String> errors=new HashMap<>();
        ex.getBindingResult().getFieldErrors().forEach(e->errors.put(e.getField(),e.getDefaultMessage()));
        return ResponseEntity.badRequest().body(errors);
    }
}
