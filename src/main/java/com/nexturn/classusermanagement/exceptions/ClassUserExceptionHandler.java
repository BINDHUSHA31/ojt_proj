package com.nexturn.classusermanagement.exceptions;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;


@ControllerAdvice
public class ClassUserExceptionHandler {
	@ExceptionHandler(value =UserAlreadyExistsException.class)
	public ResponseEntity<String> UserAlreadyExistsException(UserAlreadyExistsException ex){
		
		return new ResponseEntity<String>(ex.getMessage(),HttpStatus.NOT_FOUND);
	}
	
	@ExceptionHandler(value = ClazzAlreadyExistsException.class)
	public ResponseEntity<String> ClazzAlreadyExistsException(ClazzAlreadyExistsException ex){
		
		return new ResponseEntity<String>(ex.getMessage(),HttpStatus.NOT_FOUND);
	}
	
	@ExceptionHandler(value = UserNotFoundException.class)
	public ResponseEntity<String> UserNotFoundException(UserNotFoundException ex){
		
		return new ResponseEntity<String>(ex.getMessage(),HttpStatus.NOT_FOUND);
	}
	
	@ExceptionHandler(value = ClassesNotFoundException.class)
	public ResponseEntity<String> ClassesNotFoundException(ClassesNotFoundException ex){
		
		return new ResponseEntity<String>(ex.getMessage(),HttpStatus.NOT_FOUND);
	}
	
	@ExceptionHandler(value = UserAlreadyAssignedToClassException.class)
	public ResponseEntity<String> UserAlreadyAssignedToClassException(UserAlreadyAssignedToClassException ex){
		
		return new ResponseEntity<String>(ex.getMessage(),HttpStatus.NOT_FOUND);
	}
}
