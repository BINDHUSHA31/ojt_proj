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
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.nexturn.classusermanagement.entity.Classes;
import com.nexturn.classusermanagement.entity.UserClass;
import com.nexturn.classusermanagement.entity.Users;
import com.nexturn.classusermanagement.service.UserClassService;

@RestController
@RequestMapping("/userClasses")
@CrossOrigin(origins= {"http://localhost:3000"})
public class UserClassController {
	
	 @Autowired
	 private UserClassService userClassService;
	 
	 @PostMapping("/assign")
	 public ResponseEntity<String> assignUserToClass(
	            @RequestParam Long userId,
	            @RequestParam Long classId) {
	        String message = userClassService.assignUserToClass(userId, classId);
	        return new ResponseEntity<String>(message,HttpStatus.OK);
	 }
	 
	 @DeleteMapping("/remove")
	    public ResponseEntity<String> removeUserFromClass(
	            @RequestParam Long userId,
	            @RequestParam Long classId) {
	        String message = userClassService.removeUserFromClass(userId, classId);
	        return new ResponseEntity<String>(message,HttpStatus.OK);
	   }

	 @GetMapping("/class/{classId}/users")
	 public ResponseEntity<List<Users>> getUsersByClass(@PathVariable Long classId) {
	     List<Users> users = userClassService.getUsersByClass(classId);
	     return new ResponseEntity<List<Users>>(users,HttpStatus.OK);
	 }

	 @GetMapping("/user/{userId}/classes")
	 public ResponseEntity<List<Classes>> getClassesByUser(@PathVariable Long userId) {
	     List<Classes> classes = userClassService.getClassesByUser(userId);
	     return new ResponseEntity<List<Classes>>(classes,HttpStatus.OK);
	 }
	 
	 @GetMapping("/get-all")
	    public ResponseEntity<List<UserClass>> allClassesWithUsers() {
	        List<UserClass> classWithUsers=userClassService.allClassesWithUsers();
	        return new ResponseEntity<List<UserClass>>(classWithUsers,HttpStatus.OK);
	    }

}
