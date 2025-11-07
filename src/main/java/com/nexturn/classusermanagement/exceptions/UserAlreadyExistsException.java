package com.nexturn.classusermanagement.exceptions;

@SuppressWarnings("serial")
public class UserAlreadyExistsException extends RuntimeException{
	public UserAlreadyExistsException() {
		super("user already exists..");
	}

}
