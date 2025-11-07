package com.nexturn.classusermanagement.exceptions;

@SuppressWarnings("serial")
public class UserNotFoundException extends RuntimeException {
	public UserNotFoundException() {
		super("User Id is Incorrect, please enter a valid id..");
	}

}
