Understand the ports:
Container	        Host port	Purpose
mongone	27017       Primary candidate
mongotwo 27018	    Secondary candidate
mongothree 27019	Secondary candidate

All three containers use internal
 port 27017. Docker maps different
  host ports so you can connect to 
  each from your Windows machine.