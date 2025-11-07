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

import com.nexturn.classusermanagement.entity.Users;
import com.nexturn.classusermanagement.service.UsersService;

@RestController
@RequestMapping("/user")
@CrossOrigin(origins= {"http://localhost:3000"})
public class UsersController {
	
	 @Autowired
	 private UsersService usersService;
	 
	 @PostMapping
	 public ResponseEntity<String> addUser(@RequestBody Users user) {
	      String message = usersService.addUser(user);
	      return new ResponseEntity<String>(message,HttpStatus.OK);
	 }

	 @GetMapping("/{id}")
	    public ResponseEntity<Users> getUserById(@PathVariable Long id) {
	        Users user = usersService.getUserById(id);
	        return new ResponseEntity<Users>(user,HttpStatus.OK);
	  }
	 
	 @GetMapping("type/{userType}")
	 public ResponseEntity<List<Users>> getUsersByUserType(@PathVariable Users.UserType userType) {
	     List<Users> users = usersService.getUsersByUserType(userType);
	     return new ResponseEntity<>(users, HttpStatus.OK);
	 }

	 
	 @GetMapping
	    public ResponseEntity<List<Users>> getAllUsers() {
	        List<Users> users = usersService.getAllUsers();
	        return new ResponseEntity<List<Users>>(users,HttpStatus.OK);
	    }
	 
	 @PutMapping("/{id}")
	    public ResponseEntity<String> updateUser(@PathVariable Long id, @RequestBody Users user) {
	        String message = usersService.updateUser(id, user);
	        return new ResponseEntity<String>(message,HttpStatus.OK);
	    }
	 
	 @DeleteMapping("/{id}")
	    public ResponseEntity<String> deleteUser(@PathVariable Long id) {
	        String message = usersService.deleteUser(id);
	        return new ResponseEntity<String>(message,HttpStatus.OK);
	    }
}
