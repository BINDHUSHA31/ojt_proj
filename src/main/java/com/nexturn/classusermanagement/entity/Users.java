package com.nexturn.classusermanagement.entity;

import java.sql.Timestamp;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;

@Entity
@Table(name="users")
public class Users {
	@Id @GeneratedValue
	private Long userId;
	
	private String firstname;
	
	private String lastname;
	
	@Enumerated(EnumType.STRING)
	public UserType userType;
	
	 @Column(nullable = false, updatable = false)
	    private Timestamp createdAt;

	    @Column(nullable = false)
	    private Timestamp updatedAt;
	
	public enum UserType {
	    Student, Teacher, Admin
	}

	public Long getUserId() {
		return userId;
	}
	
	public void setUserId(Long userId) {
		this.userId = userId;
	}
	
	public String getFirstname() {
		return firstname;
	}
	
	public void setFirstname(String firstname) {
		this.firstname = firstname;
	}
	
	public String getLastname() {
		return lastname;
	}
	
	public void setLastname(String lastname) {
		this.lastname = lastname;
	}
	
	public UserType getUserType() {
		return userType;
	}
	
	public void setUserType(UserType userType) {
		this.userType = userType;
	}
	  
	 @PrePersist
	    protected void onCreate() {
	        createdAt = new Timestamp(System.currentTimeMillis());
	        updatedAt = createdAt;
	    }

	    @PreUpdate
	    protected void onUpdate() {
	        updatedAt = new Timestamp(System.currentTimeMillis());
	    }
}
	
