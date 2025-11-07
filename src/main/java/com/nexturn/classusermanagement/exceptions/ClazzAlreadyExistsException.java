package com.nexturn.classusermanagement.exceptions;

@SuppressWarnings("serial")
public class ClazzAlreadyExistsException extends RuntimeException{
	public ClazzAlreadyExistsException() {
		super("class Already Exists...");
	}

}
