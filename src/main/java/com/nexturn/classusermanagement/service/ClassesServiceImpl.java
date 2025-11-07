package com.nexturn.classusermanagement.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.nexturn.classusermanagement.entity.Classes;
import com.nexturn.classusermanagement.exceptions.ClassesNotFoundException;
import com.nexturn.classusermanagement.exceptions.ClazzAlreadyExistsException;
import com.nexturn.classusermanagement.repository.ClassRepository;

@Service
public class ClassesServiceImpl implements ClassesService {
	
	@Autowired
    private ClassRepository classesRepo;

	@Override
	public String addClass(Classes cls) {
		 if (classesRepo.existsByName(cls.getName())) {
		        throw new ClazzAlreadyExistsException();
		    }

		    classesRepo.save(cls);
		    return "Class created successfully";
	}

	@Override
	public Classes getClassById(Long classId) {
		return classesRepo.findById(classId)
                .orElseThrow(() -> new ClassesNotFoundException());

	}

	@Override
	public List<Classes> getAllClasses() {
		return classesRepo.findAll();
	}

	@Override
	public String updateClass(Long classId, Classes cls) {
		 Classes existingClass = classesRepo.findById(classId)
	                .orElseThrow(() -> new ClassesNotFoundException());
	        existingClass.setName(cls.getName());
	        existingClass.setDescription(cls.getDescription());
	        classesRepo.save(existingClass);
	        return "Class updated Successfully...";
	}

	@Override
	public String deleteClass(Long classId) {
		 Classes existingClass = classesRepo.findById(classId)
	                .orElseThrow(() -> new ClassesNotFoundException());
	        classesRepo.delete(existingClass);
	        return "Class ID:"+existingClass.getClassId()+" is deleted successfully.." ;
	}
}
