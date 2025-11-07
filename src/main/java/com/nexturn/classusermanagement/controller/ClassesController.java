package com.nexturn.classusermanagement.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.nexturn.classusermanagement.entity.Classes;
import com.nexturn.classusermanagement.service.ClassesService;

@RestController
@RequestMapping("/class")
@CrossOrigin(origins= {"http://localhost:3000"})
public class ClassesController {

    @Autowired
    private ClassesService classesService;
    
    @PostMapping
    public ResponseEntity<String> addClass(@RequestBody Classes cls) {
        String message = classesService.addClass(cls);
        return new ResponseEntity<String>(message,HttpStatus.OK);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Classes> getClassById(@PathVariable Long id) {
        Classes cls = classesService.getClassById(id);
        return new ResponseEntity<Classes>(cls,HttpStatus.OK);
    }
    
    @GetMapping
    public ResponseEntity<List<Classes>> getAllClasses() {
        List<Classes> classes = classesService.getAllClasses();
        return new ResponseEntity<List<Classes>>(classes,HttpStatus.OK);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<String> updateClass(@PathVariable Long id, @RequestBody Classes cls) {
        String message = classesService.updateClass(id, cls);
        return new ResponseEntity<String>(message,HttpStatus.OK);
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteClass(@PathVariable Long id) {
        String message = classesService.deleteClass(id);
        return new ResponseEntity<String>(message,HttpStatus.OK);
    }

}
