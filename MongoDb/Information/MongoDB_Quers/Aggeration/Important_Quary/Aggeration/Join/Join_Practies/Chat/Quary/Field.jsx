Memory trick

Read a $lookup like an English sentence:

"Take the value of messages.from and find documents in usermessages where _id is the same. Put the matching documents into sender."

So:

localField → What value am I taking
 from the current collection?


foreignField → Which field in 
the other collection should match that value?


as → Where should MongoDB store
 the matching documents?

If you understand this comparison:

messages.from  ==  usermessages._id

you understand the basic idea behind $lookup.