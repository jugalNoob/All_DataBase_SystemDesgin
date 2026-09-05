1 .  Condtaion 

update users
set age ='jugal'
where age between 20 and 30
Returning *


2. 

update users
set name ='jugal'
    age=age+1
	age=age*1
where age between 20 and 30
Returning *


// Single Update Users 
update users
set name= 'karan sharma'
where id =16



// Many Update Users 
update users
set age = age +1




//Inc all Users
update users
set age = age +1



/// Multi Update Optione ::::::

update users
set   age = age +1
      name = 'jonny sins'
where id = 10