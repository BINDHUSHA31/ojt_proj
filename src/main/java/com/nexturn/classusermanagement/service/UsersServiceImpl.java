package com.nexturn.classusermanagement.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.nexturn.classusermanagement.entity.Users;
import com.nexturn.classusermanagement.exceptions.UserAlreadyExistsException;
import com.nexturn.classusermanagement.exceptions.UserNotFoundException;
import com.nexturn.classusermanagement.repository.UserRepository;

@Service
public class UsersServiceImpl implements UsersService {
	
	  @Autowired
	  private UserRepository usersRepo;


	@Override
	public String addUser(Users user) {
		 if (usersRepo.existsByFirstnameAndLastnameAndUserType(
		            user.getFirstname(), user.getLastname(), user.getUserType())) {
		        throw new UserAlreadyExistsException();
		    }

		    usersRepo.save(user);
		    return "User created successfully";
	}

	@Override
	public Users getUserById(Long id) {
		 return usersRepo.findById(id)
	                .orElseThrow(() -> new UserNotFoundException());
	}
	
//	@Override
//	public Users getUserByUserType(Users.UserType userType) {
//		return usersRepo.findByUserType(userType)
//                .orElseThrow(() -> new UserNotFoundException());
//	}
	
	@Override
	public List<Users> getUsersByUserType(Users.UserType userType) {
	    return usersRepo.findByUserType(userType);
	}


	@Override
	public List<Users> getAllUsers() {
		return usersRepo.findAll();
	}

	@Override
	public String updateUser(Long id, Users user) {
		 Users existingUser = usersRepo.findById(id)
	                .orElseThrow(() -> new UserNotFoundException());
	        existingUser.setFirstname(user.getFirstname());
	        existingUser.setLastname(user.getLastname());
	        existingUser.setUserType(user.getUserType());
	        usersRepo.save(existingUser);
	        return "User updated Successfully..";
	}

	@Override
	public String deleteUser(Long id) {
		Users existingUser = usersRepo.findById(id)
                .orElseThrow(() -> new UserNotFoundException());
        usersRepo.delete(existingUser);
        return "User Id:"+ existingUser.getUserId()+" deleted successfully.." ;
	}

	

}
