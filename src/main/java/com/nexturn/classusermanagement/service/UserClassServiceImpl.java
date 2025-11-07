package com.nexturn.classusermanagement.service;

import java.util.List;

import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.nexturn.classusermanagement.entity.Classes;
import com.nexturn.classusermanagement.entity.UserClass;
import com.nexturn.classusermanagement.entity.Users;
import com.nexturn.classusermanagement.exceptions.ClassesNotFoundException;
import com.nexturn.classusermanagement.exceptions.UserAlreadyAssignedToClassException;
import com.nexturn.classusermanagement.exceptions.UserNotFoundException;
import com.nexturn.classusermanagement.repository.ClassRepository;
import com.nexturn.classusermanagement.repository.UserClassRepository;
import com.nexturn.classusermanagement.repository.UserRepository;

@Service
public class UserClassServiceImpl implements UserClassService{
	
	@Autowired
    private UserClassRepository userClassRepo;
	
    @Autowired
    private UserRepository usersRepo;
    
    @Autowired
    private ClassRepository classesRepo;

	@Override
	public String assignUserToClass(Long userId, Long classId) {
		 Users user = usersRepo.findById(userId)
	                .orElseThrow(() -> new UserNotFoundException());
	     Classes clazz = classesRepo.findById(classId)
	                .orElseThrow(() -> new ClassesNotFoundException());

	     
	        Optional<UserClass> existing = userClassRepo.findByUserAndClazz(user, clazz);
	        if (existing.isPresent()) {
	            throw new UserAlreadyAssignedToClassException();
	        }

	        UserClass uc = new UserClass();
	        uc.setUser(user);
	        uc.setClazz(clazz);
	        userClassRepo.save(uc);

	        return "User "+  uc.getUser().getUserId()+" assigned to class "+uc.getClazz().getClassId() +" successfully";
	}

	@Override
	public String removeUserFromClass(Long userId, Long classId) {
		 Users user = usersRepo.findById(userId)
	                .orElseThrow(() -> new UserNotFoundException());
	        Classes clazz = classesRepo.findById(classId)
	                .orElseThrow(() -> new ClassesNotFoundException());

	        UserClass uc = userClassRepo.findByUserAndClazz(user, clazz)
	                .orElseThrow(() -> new RuntimeException("Assignment not found"));
	        userClassRepo.delete(uc);
	        return "User removed from class successfully";
	}
	
	@Override
	public List<Users> getUsersByClass(Long classId) {
	    Classes clazz = classesRepo.findById(classId)
	            .orElseThrow(()-> new ClassesNotFoundException());

	    List<UserClass> assignments = userClassRepo.findByClazz(clazz);
	    return assignments.stream()
	                      .map(UserClass::getUser)
	                      .collect(Collectors.toList());
	}

	@Override
	public List<Classes> getClassesByUser(Long userId) {
	    Users user = usersRepo.findById(userId)
	            .orElseThrow(()->new UserNotFoundException());

	    List<UserClass> assignments = userClassRepo.findByUser(user);
	    return assignments.stream()
	                      .map(UserClass::getClazz)
	                      .collect(Collectors.toList());
	}
	
	 @Override
	    public List<UserClass> allClassesWithUsers() {
		 List<UserClass> allAssignments = userClassRepo.findAll();

		    for (UserClass uc : allAssignments) {
		        Classes cls = uc.getClazz();
		        Users user = uc.getUser();

		        System.out.println("Class: " + cls.getName() + 
		                           " → User: " + user.getFirstname() + " " + user.getLastname() +
		                           " (" + user.getUserType() + ")");
		    }

		    return allAssignments;

	 }
}
