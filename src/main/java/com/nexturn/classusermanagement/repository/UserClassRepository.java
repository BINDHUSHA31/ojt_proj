package com.nexturn.classusermanagement.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.nexturn.classusermanagement.entity.Classes;
import com.nexturn.classusermanagement.entity.UserClass;
import com.nexturn.classusermanagement.entity.Users;

@Repository
public interface UserClassRepository extends JpaRepository<UserClass, Long> {
	Optional<UserClass> findByUserAndClazz(Users user, Classes clazz);
	List<UserClass> findByClazz(Classes Clazz);
	List<UserClass> findByUser(Users user);

}

