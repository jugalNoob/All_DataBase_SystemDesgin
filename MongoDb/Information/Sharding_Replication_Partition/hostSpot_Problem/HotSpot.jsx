

What is the Hotspot Problem?


In backend development and distributed systems, the Hotspot 
Problem happens when one server, database, cache key, or partition
 receives much more traffic than others.

As a result, that particular resource becomes overloaded, even when
 the rest of your system has enough capacity.


 1. Simple example


Imagine you have 3 Node.js servers.

Server A


10,000 requests

Overloaded


Server B


2,000 requests

Normal

Server C


1,500 requests

Normal


Even though you have three servers, Server A gets most
 of the traffic. Requests may become slow or fail.


This is a hotspot.


2. Where can hotspots happen?

A. Database hotspot

One database partition or shard receives too many queries because many requests access the same data.

Example: one popular product in an online store.


B. Server hotspot

One API server receives much more traffic than the others.

Example: requests are distributed unevenly by a load balancer.


C. Redis hotspot

One frequently accessed cache key receives thousands of requests.

Example: product:iphone is requested far more often than other keys.



