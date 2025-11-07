package com.nexturn.classusermanagement.exceptions;

@SuppressWarnings("serial")
public class ClassesNotFoundException extends RuntimeException {
	public ClassesNotFoundException() {
		super("Class Id is Incorrect, please enter a valid id..");
	}
}
