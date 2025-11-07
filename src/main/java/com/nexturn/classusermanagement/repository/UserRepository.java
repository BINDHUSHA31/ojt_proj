package com.nexturn.classusermanagement.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.nexturn.classusermanagement.entity.Users;
import com.nexturn.classusermanagement.entity.Users.UserType;

@Repository
public interface UserRepository extends JpaRepository<Users, Long> { 
	
	  boolean existsByFirstnameAndLastnameAndUserType(String firstname, String lastname, UserType userType);

	   Optional<Users> findByFirstnameAndLastnameAndUserType(String firstname, String lastname, UserType userType);

	   List<Users> findByUserType(Users.UserType userType);

}

