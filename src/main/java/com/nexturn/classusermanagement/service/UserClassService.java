package com.nexturn.classusermanagement.service;

import java.util.List;

import com.nexturn.classusermanagement.entity.Classes;
import com.nexturn.classusermanagement.entity.UserClass;
import com.nexturn.classusermanagement.entity.Users;

public interface UserClassService {
	String assignUserToClass(Long userId, Long classId);
    String removeUserFromClass(Long userId, Long classId);
    List<Users> getUsersByClass(Long classId);
    List<Classes> getClassesByUser(Long userId);
    List<UserClass> allClassesWithUsers();
}
