package com.nexturn.classusermanagement.service;

import java.util.List;

import com.nexturn.classusermanagement.entity.Classes;

public interface ClassesService {
	String addClass(Classes cls);
    Classes getClassById(Long classId);
    List<Classes> getAllClasses();
    String updateClass(Long classId, Classes cls);
    String deleteClass(Long classId);
}
