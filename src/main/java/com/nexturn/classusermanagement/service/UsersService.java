package com.nexturn.classusermanagement.service;

import java.util.List;

import com.nexturn.classusermanagement.entity.Users;

public interface UsersService {
	 	String addUser(Users user);
	    Users getUserById(Long id);
	    List<Users> getUsersByUserType(Users.UserType userType);
	    List<Users> getAllUsers();
	    String updateUser(Long id, Users user);
	    String deleteUser(Long id);
}
