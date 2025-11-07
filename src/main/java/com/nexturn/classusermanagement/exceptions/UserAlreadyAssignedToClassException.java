package com.nexturn.classusermanagement.exceptions;

@SuppressWarnings("serial")
public class UserAlreadyAssignedToClassException extends RuntimeException{
	public UserAlreadyAssignedToClassException() {
		super("User Already assigned to class...");
	}
}
